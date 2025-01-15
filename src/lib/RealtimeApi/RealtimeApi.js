import axios from "axios"
import { RealtimeClient } from "@openai/realtime-api-beta"

import { instructions } from './utils/conversation_config'
import { WavRecorder } from './WavRecorder'
import { WavStreamPlayer } from './WavStreamPlayer'
import { copilotStore } from "@/stores/ai/copilot"

export default class RealTimeApi {
  client
  instructions
  wavRecorder
  wavStreamPlayer
  startTime = new Date().toISOString()
  isConnected = false
  realTimeEvents = []
  items = []
  memoryKv = {}
  canPushToTalk = true
  isRecording = false

  constructor(_instructions) {
    this.instructions = _instructions
  }

  async init() {
    this.client = new RealtimeClient({
      apiKey: await this.generateEphemeralKey(),
      dangerouslyAllowAPIKeyInBrowser: true,
    })
    console.log(this.client)
    this.wavRecorder = new WavRecorder({
      sampleRate: 24000,
    })
    this.wavStreamPlayer = new WavStreamPlayer({
      sampleRate: 24000
    })

    // Set instructions
    this.client.updateSession({ instructions: this.instructions || instructions, voice: copilotStore().voice })
    // Set transcription, otherwise we don't get user transcriptions back
    this.client.updateSession({ input_audio_transcription: { model: 'whisper-1' } })

    // Add Tools
    this.client.addTool({
      name: 'set_memory',
      description: 'Saves important data about the user into memory.',
      parameters: {
        type: 'object',
        properties: {
          key: {
            type: 'string',
            description: 'The key of the memory value. Always use lowercase and underscores, no other characters.',
          },
          value: {
            type: 'string',
            description: 'Value can be anything represented as a string.',
          }
        },
        required: ['key', 'value'],
      },
    }, this.updateMemoryKv)

    // handle realtime events from client + server for event logging
    this.client.on('realtime.event', (realtime_event) => {
      const last_event = this.realTimeEvents[this.realTimeEvents.length - 1]

      if (last_event?.event.type === realtime_event.event.type) {
        last_event.count += 1
        this.realTimeEvents = this.realTimeEvents.slice(0, -1).concat(last_event)
      } else {
        this.realTimeEvents = this.realTimeEvents.concat(realtime_event)
      }
    })
    this.client.on('error', (event) => console.error(event))
    this.client.on('conversation.interrupted', async () => {
      const track_sample_offset = await this.wavStreamPlayer.interrupt()
      if (track_sample_offset?.trackId) {
        const { trackId, offset } = track_sample_offset
        await this.client.cancelResponse(trackId, offset)
      }
    })
    this.client.on('conversation.updated', async ({ item, delta }) => {
      const items = this.client.conversation.getItems();

      if (delta?.audio) {
        this.wavStreamPlayer.add16BitPCM(delta.audio, item.id)
      }
      if (item.status === 'completed' && item.formatted.audio?.length) {
        const wav_file = await WavRecorder.decode(
          item.formatted.audio,
          24000,
          24000
        )
        item.formatted.file = wav_file
      }

      this.items = items
    })

    this.items = this.client.conversation.getItems()
  }

  async generateEphemeralKey() {
    return new Promise((resolve, reject) => {
      axios.post(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/realtime-api/generate-ephemeral-token`)
        .then(({ data }) => {
          resolve(data.client_secret.value)
        }).catch(reject)
    })
  }

  async updateMemoryKv(key, value) {
    this.memoryKv[key] = value
    return { ok: true }
  }

  async connect() {
    await this.init()

    const client = this.client;
    const wavRecorder = this.wavRecorder
    const wavStreamPlayer = this.wavStreamPlayer

    // Set State Variables
    this.startTime = new Date().toISOString()
    this.isConnected = true
    this.realTimeEvents = []
    this.items = this.client.conversation.getItems()
    this.isRecording = false

    // Connect to microphone
    await wavRecorder.begin()

    // Connect to audio output
    await wavStreamPlayer.connect()

    // Connect to realtime API
    await client.connect()

    client.sendUserMessageContent([{
      type: 'input_text',
      text: 'Hello!',
    }])

    if (client.getTurnDetectionType() === 'server_vad') {
      await wavRecorder.record((data) => client.appendInputAudio(data.mono))
    }
  }

  disconnect() {
    this.isConnected = false
    this.realTimeEvents = []
    this.items = []
    this.memoryKv = {}

    this.client.disconnect()
    this.wavRecorder.end()
    this.wavStreamPlayer.interrupt()
  }

  deleteConversationItem(id) {
    this.client.deleteItem(id)
  }

  async startRecording() {
    if (this.canPushToTalk) {
      this.isRecording = true
      const trackSampleOffset = await this.wavStreamPlayer.interrupt()

      if (trackSampleOffset?.trackId) {
        const { trackId, offset } = trackSampleOffset
        await this.client.cancelResponse(trackId, offset)
      }

      await this.wavRecorder.record((data) => this.client.appendInputAudio(data.mono))
    }
  }

  async stopRecording() {
    if (this.canPushToTalk) {
      this.isRecording = false
      await this.wavRecorder.pause()
      this.client.createResponse()
    }
  }

  async changeTurnEndType(value) {
    if (value == 'none' && this.wavRecorder.getStatus() === 'recording') {
      await this.wavRecorder.pause()
    }

    this.client.updateSession({
      turn_detection: value === 'none' ? null : { type: 'server_vad' }
    })

    if (value === 'server_vad' && this.client.isConnected()) {
      await this.wavRecorder.record((data) => this.client.appendInputAudio(data.mono))
    }
    this.canPushToTalk = value === 'none'
  }

  async addContext(items) {
    items.map((item) => {
      console.log(item)
      this.client.realtime.send('conversation.item.create', {
        item: {
          type: 'message',
          role: item.role,
          content: [{
            type: 'input_text',
            text: item.content
          }],
        },
      });
    })
  }
}