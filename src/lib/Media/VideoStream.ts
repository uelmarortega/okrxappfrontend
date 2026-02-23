// npm dependencies
import { VideoStreamMerger } from 'video-stream-merger'

import VirtualBackgroundDrawer from './VirtualBackgroundDrawer'
import type MediaDeviceManager from '../MediaDeviceManager'

export default class VideoStream {
  rawStream!: MediaStream | null
  merger!: VideoStreamMerger
  virtualBackgroundDrawer: VirtualBackgroundDrawer

  constructor(public mediaDeviceManager: MediaDeviceManager) {
    this.mediaDeviceManager.on('cameraChanged', this.handleCameraChanged, this)
    this.virtualBackgroundDrawer = new VirtualBackgroundDrawer(mediaDeviceManager)
  }

  handleCameraChanged() {
    this.initialize()
  }

  initialize() {
    return new Promise((resolve: Function) => {
      const video = this.mediaDeviceManager.camera
        ? {
            deviceId: { exact: this.mediaDeviceManager.camera.deviceId },
            aspectRatio: 16 / 9
          }
        : {
            aspectRatio: 16 / 9
          }
      navigator.mediaDevices.getUserMedia({ audio: false, video }).then((stream: MediaStream) => {
        // const settings = this.getStreamResolutions(stream)
        const width = 1280
        const height = Math.round(width / (16 / 9))

        if (this.merger == null) {
          //  @ts-ignore
          this.merger = new VideoStreamMerger({
            width,
            height
          })

          this.merger.start()
        } else {
          this.merger.width = width
          this.merger.height = height
        }

        this.setStream(stream)
        resolve(this.rawStream)
      })
    })
  }

  setStream(stream: MediaStream) {
    // replace the current audio stream
    if (this.rawStream) {
      this.stopCurrentStream()
      this.merger.removeStream(this.rawStream)
    }

    // @ts-ignore
    this.merger.addStream(stream, {
      mute: true,
      draw: async (ctx: CanvasRenderingContext2D, frame: any, done: Function) => {
        const draw_coordinates = this.getDrawCoordinates(frame)

        if (this.mediaDeviceManager.isVirtualBackgroundEnabled) {
          await this.virtualBackgroundDrawer.sendFrame(frame, ctx, draw_coordinates)
        } else {
          ctx.drawImage(
            frame,
            draw_coordinates.sx,
            draw_coordinates.sy,
            draw_coordinates.sWidth,
            draw_coordinates.sHeight,
            draw_coordinates.x,
            draw_coordinates.y,
            draw_coordinates.width,
            draw_coordinates.height
          )
        }

        done()
      }
    })
    this.rawStream = stream
  }

  /**
   * Compute Draw Coordinates
   *
   * @param {Video} frame
   * @return {object}
   */
  getDrawCoordinates(frame: any) {
    const width = frame.videoWidth
    const height = frame.videoHeight

    // var r = this.getCoverResolution({ width, height })
    const ratio = width / this.merger.width

    const m_width = this.merger.width * ratio
    const m_height = this.merger.height * ratio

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
    const videoTracks = stream.getVideoTracks()

    return videoTracks[0].getSettings()
  }

  destroy() {
    if (this.merger) {
      this.merger.destroy()
    }

    this.mediaDeviceManager.removeListener('cameraChanged', this.handleCameraChanged)

    this.stopCurrentStream()
    this.virtualBackgroundDrawer.destroy()
  }

  stopCurrentStream() {
    if (this.rawStream) {
      this.rawStream.getTracks().map((track) => {
        track.stop()
      })
    }
  }
}
