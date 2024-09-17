// npm dependencies
import { VideoStreamMerger } from 'video-stream-merger'

import type MediaDeviceManager from '../MediaDeviceManager'
import Emitter from '@/lib/Emitter'

export default class AudioStream extends Emitter {
  rawStream!: MediaStream | null
  merger!: VideoStreamMerger

  constructor(public mediaDeviceManager: MediaDeviceManager) {
    super()

    this.mediaDeviceManager.on('microphoneChanged', this.handleMicrophoneChanged, this)
    this.mediaDeviceManager.on('speakerChanged', this.handleSpeakerChanged, this)
  }

  handleMicrophoneChanged() {
    this.initialize()
  }

  handleSpeakerChanged() {
    navigator.mediaDevices.getUserMedia({ audio: true, video: false }).then((stream: MediaStream) => {
      if (this.merger == null) {
        this.createMerger()
      }

      this.setStream(stream)
    })
  }

  initialize() {
    return new Promise((resolve: Function) => {
      const audio = this.mediaDeviceManager.microphone
        ? {
            deviceId: { exact: this.mediaDeviceManager.microphone.deviceId },
            echoCancellation: true,
            noiseSuppression: true
          }
        : true
      navigator.mediaDevices.getUserMedia({ audio, video: false }).then((stream: MediaStream) => {
        if (this.merger == null) {
          this.createMerger()
        }

        this.setStream(stream)
        resolve(stream)
      })
    })
  }

  createMerger() {
    if (this.merger) {
      // this.merger.destroy()
    }

    //  @ts-ignore
    this.merger = new VideoStreamMerger({
      width: 0,
      height: 0,
      fps: 0,
      clearRect: false,
      // @ts-ignore
      audioContext: null
    })

    this.merger.start()
    this.emit('stream', this.merger.result)
  }

  setStream(stream: MediaStream) {
    // @ts-ignore
    this.merger.addStream(stream, {})

    if (this.rawStream) {
      this.stopCurrentStream()
      this.merger.removeStream(this.rawStream)
      console.log('removed stream')
    }

    this.rawStream = stream
  }

  destroy() {
    if (this.merger) {
      this.merger.destroy()
    }

    this.mediaDeviceManager.removeListener('cameraChanged', this.handleMicrophoneChanged)

    this.stopCurrentStream()
  }

  stopCurrentStream() {
    if (this.rawStream) {
      this.rawStream.getTracks().map((track) => {
        track.stop()
      })
    }
  }
}
