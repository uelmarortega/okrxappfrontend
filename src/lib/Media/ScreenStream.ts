import Emitter from '../Emitter'

export default class ScreenStream extends Emitter {
  rawStream!: MediaStream | null
  maxFrameRate: number = import.meta.env.VITE_JANUS_SCREENSHARE_MAX_FPS || 15

  handleCameraChanged() {
    this.initialize()
  }

  initialize() {
    return new Promise((resolve: Function, reject: Function) => {
      const constraints = {
        audio: true,
        video: {
          frameRate: {
            max: this.maxFrameRate
          }
        }
      }
      navigator.mediaDevices
        .getDisplayMedia(constraints)
        .then((stream: MediaStream) => {
          // stop current stream
          this.stopCurrentStream()

          this.rawStream = stream

          resolve(this.rawStream)
          this.detectOnStreamEnded(this.rawStream)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  detectOnStreamEnded(stream: MediaStream) {
    stream.getVideoTracks()[0].onended = () => {
      this.emit('streamEnded')
      this.rawStream = null
    }
  }

  destroy() {
    this.stopCurrentStream()
  }

  stopCurrentStream() {
    if (this.rawStream) {
      this.rawStream.getTracks().map((track) => {
        track.stop()
      })
      this.rawStream = null
    }
  }
}
