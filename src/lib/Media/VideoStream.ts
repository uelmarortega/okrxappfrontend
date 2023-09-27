// npm dependencies
import { VideoStreamMerger } from 'video-stream-merger'

import EventEmitter from 'eventemitter3'
import VirtualBackgroundDrawer from './VirtualBackgroundDrawer'
import type MediaDeviceManager from '../MediaDeviceManager'

export default class VideoStream extends EventEmitter {
  stream!: MediaStream | null
  merger!: VideoStreamMerger
  virtualBackgroundDrawer: VirtualBackgroundDrawer

  constructor(public mediaDeviceManager: MediaDeviceManager) {
    super()

    this.mediaDeviceManager.on('cameraChanged', (microphone: InputDeviceInfo) => {
      this.initialize()
    })
    this.virtualBackgroundDrawer = new VirtualBackgroundDrawer(mediaDeviceManager)
  }

  initialize() {
    return new Promise((resolve: Function, reject: Function) => {
      const video = this.mediaDeviceManager.camera
        ? {
            deviceId: { exact: this.mediaDeviceManager.camera.deviceId },
          }
        : true
      navigator.mediaDevices.getUserMedia({ audio: false, video }).then((stream: MediaStream) => {
        if (this.merger == null) {
          //  @ts-ignore
          this.merger = new VideoStreamMerger({
            width: this.getStreamResolutions(stream).width || 640,
            height: this.getStreamResolutions(stream).height || 480,
          })

          this.merger.start()
        }

        this.setStream(stream)
        resolve(this.stream)
      })
    })
  }

  setStream(stream: MediaStream) {
    // replace the current audio stream
    if (this.stream) {
      this.stopCurrentStream()
      this.merger.removeStream(this.stream)
    }

    // @ts-ignore
    this.merger.addStream(stream, {
      mute: true,
      draw: async (ctx: CanvasRenderingContext2D, frame: any, done: Function) => {
        const draw_coordinates = this.getDrawCoordinates(frame)

        if (this.mediaDeviceManager.isVirtualBackgroundEnabled) {
          await this.virtualBackgroundDrawer.sendFrame(frame, ctx, draw_coordinates)
        } else {
          ctx.drawImage(frame,
            draw_coordinates.sx, draw_coordinates.sy, draw_coordinates.sWidth, draw_coordinates.sHeight,
            draw_coordinates.x, draw_coordinates.y, draw_coordinates.width, draw_coordinates.height
          )
        }

        done()
      }
    })
    this.stream = stream
  }

  /**
   * Compute Draw Coordinates
   *
   * @param {Video} frame
   * @return {object}
   */
  getDrawCoordinates(frame: any) {
    var width = frame.videoWidth
    var height = frame.videoHeight
    
    // var r = this.getCoverResolution({ width, height })
    var ratio = width / this.merger.width

    var m_width = this.merger.width * ratio
    var m_height = this.merger.height * ratio

    return {
      sx: 0,
      sy: height - m_height,
      sWidth: m_width,
      sHeight: m_height,
      x: 0,
      y: 0,
      width: this.merger.width,
      height: this.merger.height
    }
  }

  /**
   * Get Media Stream Resolutions
   * 
   * @param {MediaStream} stream
   */
  getStreamResolutions(stream: MediaStream) {
    var videoTracks = stream.getVideoTracks()
    
    return videoTracks[0].getSettings()
  }

  destroy() {
    if (this.merger) {
      this.merger.destroy()
    }
  }

  stopCurrentStream() {
    if (this.stream) {
      this.stream.getTracks().map((track) => {
        track.stop()
      })
    }
  }
}
