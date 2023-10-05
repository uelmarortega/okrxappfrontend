import VideoStream from '@/lib/Media/VideoStream'
import type MediaDeviceManager from '../../MediaDeviceManager'
import SoundMeter from '../../SoundMeter'
import Janus from '../Janus'
import Emitter from '@/lib/Emitter'
import IceState from '@/enum/modules/video_room/IceState'
import useMediaStreamTrackRemover from '@/composables/utils/VideoRoom/useMediaStreamTrackRemover'

export default class VideoUploader extends Emitter {
  handle: any
  state: IceState = IceState.Pending
  privateId!: number
  videoStream: VideoStream
  soundMeter!: SoundMeter
  slowLink: Boolean = false
  slowLinkTimeout: any
  reconnectInterval: any

  private simulcastMaxBitrates = {
    high: 200000,
    medium: 150000,
    low: 128000
  }

  constructor(
    private janus: typeof Janus,
    private userId: number,
    private opaqueId: string,
    private roomId: string,
    private mediaDevicesManager: MediaDeviceManager
  ) {
    super()
    this.videoStream = new VideoStream(mediaDevicesManager)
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
          // console.log('ICE state changed to ' + state)
          this.state = state

          if (state === IceState.Failed || state === IceState.Disconnected) {
            // trigger republish
            this.reconnectInterval = setInterval(() => {
              if (this.state === IceState.Failed || this.state === IceState.Disconnected) {
                this.iceRestart()
              } else if (this.state === IceState.Connected) {
                clearInterval(this.reconnectInterval)
              }
            }, 10000)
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
            // console.log('Handling SDP as well...', jsep)
            this.handle.handleRemoteJsep({ jsep: jsep })
          }
        },
        onlocalstream: (stream: MediaStream) => {
          console.log('video track', stream.getTracks())
        },
        slowLink: (uplink: any, lost: any) => {
          if (lost > 5) {
            this.setSlowLink()
          }
        }
      })
    })
  }

  private setSlowLink() {
    this.slowLink = true
    clearTimeout(this.slowLinkTimeout)
    this.slowLinkTimeout = setTimeout(() => {
      this.slowLink = false
    }, 1000)
  }

  private joinRoom() {
    /**
     * Send Join Room Request
     */
    const message = {
      request: 'join',
      ptype: 'publisher',
      room: this.roomId,
      display: this.userId + '-webcam'
    }

    this.handle.send({ message })
  }

  iceRestart() {
    console.log(this.videoStream.merger.result?.getTracks())
    this.publish(true)
  }

  private async publish(refresh: boolean = false) {
    if (this.videoStream.merger == null) {
      await this.videoStream.initialize()
    }

    if (this.videoStream.merger.result) {
      useMediaStreamTrackRemover().removeTrack(this.videoStream.merger.result, 'audio')
    }

    this.handle.createOffer({
      media: {
        audioRecv: false,
        videoRecv: false,
        audioSend: false,
        videoSend: true,
        dontAddTracks: refresh,
      },
      iceRestart: refresh,
      simulcast: !refresh,
      simulcastMaxBitrates: this.simulcastMaxBitrates,
      stream: this.videoStream.merger.result,
      success: (jsep: any) => {
        const message = {
          request: 'configure',
          audio: false,
          video: true,
          refresh
        }
        this.handle.send({ message, jsep })
      },
      error: (error: any) => {
        console.error('WebRTC error:', error)
        this.emit('error', error)
      }
    })
  }

  destroy() {
    // clear reconnect interval
    clearInterval(this.reconnectInterval)

    if (this.videoStream) {
      this.videoStream.destroy()
    }

    if (this.handle) {
      this.handle.detach()
      this.handle = null
    }
  }
}
