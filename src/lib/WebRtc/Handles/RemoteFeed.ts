import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'
import type MediaDeviceManager from '../../MediaDeviceManager'
import SoundMeter from '../../SoundMeter'
import Janus from '../Janus'
import IceState from '@/enum/modules/video_room/IceState'
import Emitter from '@/lib/Emitter'

export default class RemoteFeed extends Emitter {
  handle: any
  state!: IceState
  soundMeter!: SoundMeter
  userId!: number
  type!: RemoteFeedType
  stream!: MediaStream
  audioElement!: HTMLAudioElement
  currentSubstream: number = 0
  slowLink: Boolean = false
  slowLinkTimeout: any
  reconnectInterval: any

  constructor(
    public id: string,
    public display: string,
    public privateId: string,

    public janus: typeof Janus,
    public opaqueId: string,
    public roomId: string,
    public subscriberUserId: number,
    public mediaDevicesManager: MediaDeviceManager
  ) {
    super()
    this.determineUserIdAndType()
  }

  determineUserIdAndType() {
    const display_arr = this.display.split('-')
    this.userId = parseInt(display_arr[0])

    if (display_arr.length > 1) {
      this.type = display_arr[1] as RemoteFeedType
    }
  }

  connect() {
    if (!this.handle && this.state == null) {
      this.state = IceState.Pending
      // @ts-ignore
      this.janus.attach({
        plugin: 'janus.plugin.videoroom',
        opaqueId: this.opaqueId,
        success: (handle: any) => {
          this.handle = handle
          this.subscribe()
        },
        onmessage: (msg: any, jsep: any) => {
          const event = msg['videoroom']

          if (event === 'event') {
            const substream = msg['substream']
            if (substream != null && substream != this.currentSubstream) {
              this.setCurrentSubstream(this.currentSubstream, true)
            }
          }

          if (jsep) {
            // console.log('creating answer', this.type)
            // Answer and attach
            this.handle.createAnswer({
              jsep: jsep,
              // Add data:true here if you want to subscribe to datachannels as well
              // (obviously only works if the publisher offered them in the first place)
              media: { audioSend: false, videoSend: false }, // We want recvonly audio/video
              success: (jsep: any) => {
                const body = { request: 'start', room: this.roomId }
                this.handle.send({ message: body, jsep: jsep })
              }
              // error: (error: any) => {
              //   // console.log(this)
              //   // console.error('Webrtc error', error)
              // }
            })
          }
        },
        // error: function (error: any) {
        //   // console.error(error)
        // },
        iceState: (state: IceState) => {
          this.state = state

          if (state === IceState.Failed || state === IceState.Disconnected) {
            // trigger republish
            this.reconnectInterval = setInterval(() => {
              if (this.state === IceState.Failed || this.state === IceState.Disconnected) {
                this.refresh()
              } else if (this.state === IceState.Connected) {
                clearInterval(this.reconnectInterval)
              }
            }, 5000)
          }
        },
        onremotestream: (stream: MediaStream) => {
          this.emit('audioAvailable', this)
          this.handleRemoteStream(stream)
        },
        slowLink: (uplink: any, lost: any) => {
          if (lost > 5) {
            this.setSlowLink()
          }
        }
      })
    }
  }

  setSlowLink() {
    this.slowLink = true
    clearTimeout(this.slowLinkTimeout)
    this.slowLinkTimeout = setTimeout(() => {
      this.slowLink = false
    }, 1000)
  }

  /**
   *
   */
  setCurrentSubstream(substream: number, force = false) {
    if (this.handle && this.type == RemoteFeedType.Webcam) {
      if (this.currentSubstream != substream || force) {
        this.currentSubstream = substream
        this.handle.send({ message: { request: 'configure', substream: substream } })
      }
    }
  }

  refresh() {
    if (this.handle) {
      this.handle.send({
        message: { request: 'configure', restart: true }
      })
    } else {
      clearInterval(this.reconnectInterval)
    }
  }

  subscribe() {
    const subscribe = {
      request: 'join',
      room: this.roomId,
      ptype: 'subscriber',
      feed: this.id,
      private_id: this.privateId
    }

    this.handle.send({ message: subscribe })
  }

  handleRemoteStream(stream: MediaStream) {
    this.stream = stream

    if (this.type == RemoteFeedType.Audio) {
      if (!this.soundMeter) {
        this.soundMeter = new SoundMeter()
      }

      this.soundMeter.setStream(this.stream)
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

    this.mediaDevicesManager.on('speakerChanged', (speaker: InputDeviceInfo) => {
      this.setSpeaker(speaker.deviceId)
    })
  }

  setSpeaker(deviceId: string) {
    // @ts-ignore
    this.audioElement.setSinkId(deviceId)
  }

  destroy() {
    // clear reconnect interval
    clearInterval(this.reconnectInterval)

    this.disconnect()

    if (this.soundMeter) {
      this.soundMeter.destroy()
    }

    this.mediaDevicesManager.removeListener('speakerChanged', (speaker: InputDeviceInfo) => {
      this.setSpeaker(speaker.deviceId)
    })

    this.destroyStream()
    this.handle = null
  }

  disconnect() {
    if (this.handle) {
      this.handle.detach()
      this.handle = null
    }
  }

  destroyStream() {
    if (this.stream) {
      this.stream.getTracks().map((track) => {
        track.stop()
      })
    }
  }
}
