import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'
import type MediaDeviceManager from '../../MediaDeviceManager'
import SoundMeter from '../../SoundMeter'
import Janus from '../Janus'
import EventEmitter from 'eventemitter3'

export default class RemoteFeed extends EventEmitter {
  handle: any
  connected: boolean = false
  soundMeter!: SoundMeter
  userId!: number
  type!: RemoteFeedType
  stream!: MediaStream
  audioElement!: HTMLAudioElement

  constructor(
    public id: string,
    public display: string,
    public privateId: string,

    private janus: typeof Janus,
    private opaqueId: string,
    private roomId: string,
    private subscriberUserId: number,
    private mediaDevicesManager: MediaDeviceManager
  ) {
    super()

    this.determineUserIdAndType()

    if (this.userId != this.subscriberUserId) {
      this.connect()
    }
  }

  private determineUserIdAndType() {
    var display_arr = this.display.split('-')
    this.userId = parseInt(display_arr[0])

    if (display_arr.length > 1) {
      switch (display_arr[1]) {
        case 'screen_share':
          this.type = RemoteFeedType.ScreenShare
          break
        case 'video':
          this.type = RemoteFeedType.Webcam
          break
      }
    } else {
      this.type = RemoteFeedType.Audio
    }
  }

  connect() {
    // @ts-ignore
    this.janus.attach({
      plugin: 'janus.plugin.videoroom',
      opaqueId: this.opaqueId,
      success: (handle: any) => {
        this.handle = handle
        this.subscribe()
      },
      onmessage: (msg: any, jsep: any) => {
        if (jsep) {
          // Answer and attach
          this.handle.createAnswer({
            jsep: jsep,
            // Add data:true here if you want to subscribe to datachannels as well
            // (obviously only works if the publisher offered them in the first place)
            media: { audioSend: false, videoSend: false }, // We want recvonly audio/video
            success: (jsep: any) => {
              var body = { request: 'start', room: this.roomId }
              this.handle.send({ message: body, jsep: jsep })
            },
            error: function (error: any) {
              console.error('Webrtc error', error)
            }
          })
        }
      },
      iceState: (state: string) => {
        console.log(
          'ICE state of this WebRTC PeerConnection (feed #' +
            this.handle.getId() +
            ') changed to ' +
            state
        )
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
      onremotetrack: this.handleRemoteTrack
    })
  }

  subscribe() {
    var subscribe = {
      request: 'join',
      room: this.roomId,
      ptype: 'subscriber',
      feed: this.id,
      private_id: this.privateId
    }

    this.handle.send({ message: subscribe })
  }

  handleRemoteTrack(track: MediaStreamTrack, mid: any, on: any) {
    var tracks = this.stream?.getTracks() || []

    // map tracks and override similar kind
    var found_match = false
    tracks = tracks.map((i) => {
      if (i.kind == track.kind) {
        found_match = true
        track.stop()
        return track
      }

      return i
    })

    if (!found_match) {
      tracks.push(track)
    }

    var stream = new MediaStream(tracks)
    this.stream = stream

    if (this.type == RemoteFeedType.Audio) {
      this.soundMeter = new SoundMeter(this.stream)
      this.initializeAudio()
    }
  }

  initializeAudio() {
    if (!this.audioElement) {
      this.audioElement = document.createElement('audio')
      this.audioElement.autoplay = true
    }

    this.audioElement.srcObject = this.stream
    this.setSpeaker(this.mediaDevicesManager.speaker?.deviceId || '')
  }

  setSpeaker(deviceId: string) {
    // @ts-ignore
    this.audioElement.setSinkId(deviceId)
  }

  destroy() {
    if (this.handle) {
      this.handle.detach()
      this.soundMeter.destroy()
    }

    this.destroyStream()
    this.handle = null
  }

  destroyStream() {
    if (this.stream) {
      this.stream.getTracks().map((track) => {
        track.stop()
      })
    }
  }
}
