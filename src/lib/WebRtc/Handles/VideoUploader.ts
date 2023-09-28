import VideoStream from '@/lib/Media/VideoStream'
import type MediaDeviceManager from '../../MediaDeviceManager'
import SoundMeter from '../../SoundMeter'
import Janus from '../Janus'
import EventEmitter from 'eventemitter3'

export default class VideoUploader extends EventEmitter {
  handle: any
  connected: boolean = false
  privateId!: number
  videoStream: VideoStream
  soundMeter!: SoundMeter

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
    await this.videoStream.initialize()

    this.handle.createOffer({
      media: {
        audioRecv: false,
        videoRecv: false,
        audioSend: false,
        videoSend: true
      },
      simulcast: true,
      simulcastMaxBitrates: this.simulcastMaxBitrates,
      stream: this.videoStream.merger.result,
      success: (jsep: any) => {
        const message = {
          request: 'configure',
          audio: false,
          video: true
        }
        this.handle.send({ message, jsep })
      },
      error: (error: any) => {
        console.log('WebRTC error:', error)
        this.emit('error', error)
      }
    })
  }

  destroy() {
    if (this.videoStream) {
      this.videoStream.destroy()
    }
  }
}
