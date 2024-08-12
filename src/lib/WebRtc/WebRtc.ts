import type MediaDeviceManager from '../MediaDeviceManager'
import Janus from './Janus'
import MainHandle from './Handles/MainHandle'
import VideoUploader from './Handles/VideoUploader'
import RemoteFeed from './Handles/RemoteFeed'
import ScreenShare from './Handles/ScreenShare'
import Emitter from '@/lib/Emitter'

export class WebRtc  extends Emitter {
  // private properties
  private janus!: typeof Janus
  private opaqueId: string
  private maxPublishers: number = 200

  // public properties
  mainHandle!: MainHandle
  videoHandle!: VideoUploader
  screenShareHandle!: ScreenShare
  remoteFeeds: RemoteFeed[] = []
  isInitialized: boolean = false
  status: 'connecting' | 'connected' | 'disconnected' = 'connecting'

  constructor(
    public userId: number,
    public roomId: string,
    public server: string[],
    public iceServers: RTCIceServer[],
    public interceptor: Function,
    public mediaDeviceManager: MediaDeviceManager
  ) {
    super()
    this.opaqueId = Janus.randomString(12)
  }

  connect() {
    return new Promise((resolve: Function, reject: Function) => {
      this.initiateJanus()
        .then(() => {
          //  @ts-ignore
          this.janus = new Janus({
            server: this.server,
            iceServers: this.iceServers,
            success: async () => {
              await this.initiateMainHandle()
              this.isInitialized = true
              this.status = 'connected'
              resolve()
            },
            error: (error: any) => {
              console.error('janus init failed', error)
              this.status = 'disconnected'
              this.destroy()
              reject(error)
            },
            destroyed: () => {
              //
            },
            interceptor: this.interceptor
          })
        })
        .catch((err) => {
          console.error('janus init failed', err)
          reject()
        })
    })
  }

  reconnect() {
    this.status = 'connecting'
    this.destroy()
    this.connect()
  }

  private initiateJanus() {
    return new Promise((resolve: Function) => {
      // @ts-ignore
      if (!Janus.initDone) {
        Janus.init({
          debug: false,
          callback: () => {
            resolve()
          }
        })
      } else {
        resolve()
      }
    })
  }

  initiateMainHandle() {
    return new Promise((resolve: Function) => {
      this.mainHandle = new MainHandle(
        this.janus,
        this.userId,
        this.opaqueId,
        this.roomId,
        this.mediaDeviceManager,
        this.maxPublishers
      )
      this.mainHandle.connect().then(() => {
        resolve()
      })

      this.mainHandle.on('joinedRoom', this.initiateVideoUploader, this)

      this.mainHandle.on('newRemoteFeed', this.addRemoteFeed, this)

      this.mainHandle.on('unpublished', this.removeRemoteFeed, this)

      this.mediaDeviceManager.on('cameraEnabledChanged', () => {
        if (this.mediaDeviceManager.isCameraEnabled) {
          this.initiateVideoUploader()
        } else {
          this.videoHandle.destroy()
        }
      })
    })
  }

  initiateVideoUploader() {
    if (this.mediaDeviceManager.isCameraEnabled) {
      this.videoHandle = new VideoUploader(
        this.janus,
        this.userId,
        this.opaqueId,
        this.roomId,
        this.mediaDeviceManager
      )
      this.videoHandle.connect()
    }
  }

  initiateScreenShare() {
    this.screenShareHandle = new ScreenShare(this.janus, this.userId, this.opaqueId, this.roomId)
    return this.screenShareHandle.connect()
  }

  addRemoteFeed(id: string, display: string) {
    const remote_feed = new RemoteFeed(
      id,
      display,
      this.mainHandle.privateId,
      this.janus,
      this.opaqueId,
      this.roomId,
      this.userId,
      this.mediaDeviceManager
    )

    remote_feed.on('audioAvailable', () => {
      this.emit('audioAvailable', remote_feed)
    })

    this.remoteFeeds.push(remote_feed)
    if (remote_feed.type == 'audio' && this.userId != remote_feed.userId) {
      this.remoteFeeds.find((i) => i.id == remote_feed.id)?.connect()
    }
  }

  removeRemoteFeed(id: string) {
    this.remoteFeeds.find((remote_feed, index) => {
      if (remote_feed.id == id) {
        remote_feed.destroy()
        this.remoteFeeds.splice(index, 1)
        return true
      }
    })
  }

  destroy() {
    // destroy remote feeds
    this.remoteFeeds.forEach((remote_feed) => {
      remote_feed.destroy()
    })
    this.remoteFeeds = []

    // destroy handles
    this.screenShareHandle?.destroy()
    this.videoHandle?.destroy()
    this.mainHandle?.destroy()

    // remove event listeners
    this.mainHandle?.removeListener('joinedRoom', this.initiateVideoUploader)
    this.mainHandle?.removeListener('newRemoteFeed', this.addRemoteFeed)
    this.mainHandle?.removeListener('unpublished', this.removeRemoteFeed)

    // destroy janus
    // @ts-ignore
    this.janus?.destroy()
  }
}
