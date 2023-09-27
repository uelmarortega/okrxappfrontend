import type MediaDeviceManager from '../MediaDeviceManager'
import AudioUploader from './Handles/AudioUploader'
import Janus from './Janus'
import MainHandle from './Handles/MainHandle'
import VideoUploader from './Handles/VideoUploader'
import RemoteFeed from './Handles/RemoteFeed'

export class WebRtc {
  // private properties
  private janus!: typeof Janus
  private opaqueId: string
  private maxPublishers: number = 200

  // public properties
  mainHandle!: MainHandle
  audioHandle!: AudioUploader
  videoHandle!: VideoUploader
  remoteFeeds: RemoteFeed[] = []

  constructor(
    public userId: number,
    public roomId: string,
    public server: String,
    public iceServers: String[],
    public interceptor: Function,
    public mediaDeviceManager: MediaDeviceManager
  ) {
    this.opaqueId = Janus.randomString(12)
  }

  connect() {
    return new Promise((resolve: Function, reject: Function) => {
      this.#initiateJanus()
        .then(() => {
          //  @ts-ignore
          this.janus = new Janus({
            server: this.server,
            iceServers: this.iceServers,
            success: () => {
              resolve()
            },
            error: (error: any) => {
              reject(error)
            },
            destroyed: () => {
              //
            },
            interceptor: this.interceptor
          })
        })
        .catch(() => {
          reject()
        })
    })
  }

  #initiateJanus() {
    return new Promise((resolve: Function, reject: Function) => {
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
    return new Promise((resolve: Function, reject: Function) => {
      this.mainHandle = new MainHandle(
        this.janus,
        this.userId,
        this.opaqueId,
        this.roomId,
        this.maxPublishers
      )
      this.mainHandle.attach().then(() => {
        resolve()
      })

      this.mainHandle.on('joinedRoom', () => {
        // publish the media stream
        this.audioHandle = new AudioUploader(
          this.janus,
          this.userId,
          this.opaqueId,
          this.roomId,
          this.mediaDeviceManager
        )

        if (this.mediaDeviceManager.isCameraEnabled) {
          this.initiateVideoUploader()
        }
      })

      this.mainHandle.on('newRemoteFeed', this.addRemoteFeed)

      this.mainHandle.on('unpublished', this.removeRemoteFeed)

      this.mediaDeviceManager.on('cameraEnabledChanged', () => {
        if (this.mediaDeviceManager.isCameraEnabled) {
          this.initiateMainHandle()
        } else {
          this.videoHandle.destroy()
        }
      })
    })
  }

  initiateVideoUploader() {
    this.videoHandle = new VideoUploader(
      this.janus,
      this.userId,
      this.opaqueId,
      this.roomId,
      this.mediaDeviceManager
    )
    this.videoHandle.connect()
  }

  addRemoteFeed(id: string, display: string, audio: string, video: string) {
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
}
