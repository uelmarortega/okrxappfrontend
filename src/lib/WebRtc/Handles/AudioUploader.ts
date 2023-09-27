import AudioStream from '../../Media/AudioStream'
import type MediaDeviceManager from '../../MediaDeviceManager'
import SoundMeter from '../../SoundMeter'
import Janus from '../Janus'
import EventEmitter from 'eventemitter3'

export default class AudioUploader extends EventEmitter {
  handle: any
  connected: boolean = false
  privateId!: number
  audioStream: AudioStream
  soundMeter!: SoundMeter

  constructor(
    private janus: typeof Janus,
    private userId: number,
    private opaqueId: string,
    private roomId: string,
    private mediaDevicesManager: MediaDeviceManager
  ) {
    super()
    
    this.audioStream = new AudioStream(mediaDevicesManager)
    this.audioStream.on('stream', (stream: MediaStream) => {
      this.soundMeter = new SoundMeter(stream)
    })
  }

  connect() {
    return this.attach()
  }

  private attach() {
    return new Promise((resolve: Function, reject: Function) => {
      // @ts-ignore
      this.janus.attach({
        plugin: 'janus.plugin.videoroom',
        opaqueId: this.opaqueId,
        success: (handle: any) => {
          this.handle = handle
          this.joinRoom()
          resolve()
        },
        iceState: (state: any) => {
          console.log('ICE state changed to ' + state)

          switch (state) {
            case 'connected':
              this.connected = true
              break
            case 'disconnected':
            case 'failed':
              this.connected = false
              break
          }
        },
        mediaState: (medium: any, on: any) => {
          console.log('Janus ' + (on ? 'started' : 'stopped') + ' receiving our ' + medium)
        },
        onmessage: (msg: any, jsep: any) => {
          const event = msg['videoroom']

          switch (event) {
            case 'joined':
              this.publish()
              break
          }

          if (jsep) {
            console.log('Handling SDP as well...', jsep)
            this.handle.handleRemoteJsep({ jsep: jsep })
          }
        },
        onlocalstream: (stream: MediaStream) => {
          // 
        },
        slowLink: (uplink: any, lost: any) => {
          this.emit('slowLink', uplink, lost)
        }
      })
    })
  }

  private joinRoom() {
    /**
     * Send Join Room Request
     */
    const message = {
      request: 'join',
      ptype: 'publisher',
      room: this.roomId,
      display: this.userId
    }

    this.handle.send({ message })
  }

  private async publish() {
    await this.audioStream.initialize()

    this.handle.createOffer({
      media: {
        audioRecv: false,
        videoRecv: false,
        audioSend: true,
        videoSend: false,
      },
      stream: this.audioStream.merger.result,
      success: (jsep: any) => {
        const message = {
          request: 'configure',
          audio: this.mediaDevicesManager.isMicrophoneEnabled,
          audiocodec: 'opus'
        }
        this.handle.send({ message, jsep })
      },
      error: (error: any) => {
        console.log('WebRTC error:', error)
        this.emit('error', error)
      }
    })
  }
}
