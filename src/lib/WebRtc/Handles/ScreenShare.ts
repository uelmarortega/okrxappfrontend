import SoundMeter from '../../SoundMeter'
import Janus from '../Janus'
import Emitter from '@/lib/Emitter'
import IceState from '@/enum/modules/video_room/IceState'
import ScreenStream from '@/lib/Media/ScreenStream'
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'

export default class ScreenShare extends Emitter {
  handle: any
  state: IceState = IceState.Pending
  privateId!: number
  screenStream: ScreenStream
  soundMeter!: SoundMeter
  slowLink: Boolean = false
  slowLinkTimeout: any
  reconnectInterval: any
  isActive: boolean = false

  constructor(
    private janus: typeof Janus,
    private userId: number,
    private opaqueId: string,
    private roomId: string
  ) {
    super()
    this.screenStream = new ScreenStream()
  }

  connect() {
    // end screen share if the stream ends
    this.screenStream.on('streamEnded', () => {
      this.destroy()
    })

    return this.attach()
  }

  private attach() {
    return new Promise((resolve: Function, reject: Function) => {
      this.screenStream
        .initialize()
        .then(() => {
          this.isActive = true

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
        .catch((err) => {
          console.error('Failed to initialize screen stream', err)
          // set active to false. This is an indicator that the user has denied access to screen.
          this.isActive = false
          reject(err)
          return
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
      display: this.userId + `-${RemoteFeedType.ScreenShare}`
    }

    this.handle.send({ message })
  }

  iceRestart() {
    this.publish(true)
  }

  private async publish(refresh: boolean = false) {
    this.handle.createOffer({
      media: {
        audioRecv: false,
        videoRecv: false,
        audioSend: true,
        videoSend: true,
        dontAddTracks: refresh
      },
      iceRestart: refresh,
      stream: this.screenStream.rawStream,
      success: (jsep: any) => {
        const message = {
          request: 'configure',
          audio: true,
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
    this.isActive = false

    // clear reconnect interval
    clearInterval(this.reconnectInterval)

    if (this.screenStream) {
      this.screenStream.destroy()
    }

    if (this.handle) {
      this.handle.detach()
      this.handle = null
    }
  }
}
