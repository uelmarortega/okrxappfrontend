// npm dependencies
import { VideoStreamMerger } from 'video-stream-merger'

import EventEmitter from 'eventemitter3'
import type MediaDeviceManager from '../MediaDeviceManager'

export default class AudioStream extends EventEmitter {
  stream!: MediaStream | null
  merger: VideoStreamMerger = new VideoStreamMerger({
    width: 0,
    height: 0,
    fps: 0,
    clearRect: false,
    // @ts-ignore
    audioContext: null
  })

  constructor(public mediaDeviceManager: MediaDeviceManager) {
    super()

    this.mediaDeviceManager.on('microphoneChanged', (microphone: InputDeviceInfo) => {
      this.initialize()
    })
  }

  initialize() {
    return new Promise((resolve: Function, reject: Function) => {
      const audio = this.mediaDeviceManager.microphone
        ? {
            deviceId: { exact: this.mediaDeviceManager.microphone.deviceId },
            echoCancellation: true,
            noiseSuppression: true
          }
        : true
      navigator.mediaDevices.getUserMedia({ audio, video: false }).then((stream: MediaStream) => {
        this.setStream(stream)

        if (!this.merger.started) {
          this.merger.start()
          if (this.merger.result) {
            this.emit('stream', this.merger.result)
          }
        }

        resolve(stream)
      })
    })
  }

  setStream(stream: MediaStream) {
    // replace the current audio stream
    if (this.stream) {
      this.merger.removeStream(this.stream)
    }

    // @ts-ignore
    this.merger.addStream(stream, {})
    this.stream = stream
  }
}
