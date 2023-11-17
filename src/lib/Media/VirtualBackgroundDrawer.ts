import type MediaDeviceManager from '../MediaDeviceManager'
import DefaultVirtualBackgrounds from '@/enum/modules/video_room/DefaultVirtualBackgrounds'
import type { Results } from '@mediapipe/selfie_segmentation'

export default class VirtualBackgroundDrawer {
  segmentationPerSecond: number = 10
  backgroundCanvas!: HTMLCanvasElement
  drawCoordinates!: any
  lastSegmentation: Date = new Date()
  segmentationResult!: Results | null

  constructor(public mediaDeviceManager: MediaDeviceManager) {
    this.initialize()

    this.mediaDeviceManager.on('virtualBackgroundChanged', this.setBackground, this)
  }

  /**
   * Initialize Selfie Segmentation
   */
  initialize() {
    this.setBackground(this.mediaDeviceManager.virtualBackground)
    initializeSelfieSegmentation()

    selfieSegmentation.onResults((results: Results) => {
      this.handleResults(results)
    })
  }

  /**
   * Handle Results
   */
  handleResults(results: Results) {
    this.segmentationResult = results
  }

  async setBackground(background: DefaultVirtualBackgrounds) {
    if (background == DefaultVirtualBackgrounds.systemBlur) {
      //
    } else {
      const image = new Image()
      image.crossOrigin = 'anonymous'

      image.onload = () => {
        this.backgroundCanvas = document.createElement('canvas')
        this.backgroundCanvas.width = image.width
        this.backgroundCanvas.height = image.height
        const ctx = this.backgroundCanvas.getContext('2d')
        if (ctx) {
          ctx.drawImage(image, 0, 0)
          this.drawCoordinates = null
        }
      }

      image.onerror = (err) => {
        console.error('something went wrong in loading virtual background', err)
      }

      image.src = background
    }
  }

  /**
   * Send Frame
   * @returns {Promise}
   */
  async sendFrame(frame: any, ctx: CanvasRenderingContext2D, frame_coordinates: any) {
    /**
     * Segmentation should be done 15 times per second
     */
    if (
      this.lastSegmentation.getTime() + 1000 / this.segmentationPerSecond <
      new Date().getTime()
    ) {
      this.lastSegmentation = new Date()
      if (frame.videoWidth > 0) {
        await selfieSegmentation.send({ image: frame })
      }
    }

    if (!this.drawCoordinates) {
      this.drawCoordinates = this.getDrawCoordinates(frame)
    }

    const results = this.segmentationResult

    if (!results) return

    ctx.save()
    ctx.filter = 'blur(3px)'
    ctx.clearRect(0, 0, frame_coordinates.width, frame_coordinates.height)
    ctx.drawImage(
      results.segmentationMask,
      frame_coordinates.sx,
      frame_coordinates.sy,
      frame_coordinates.sWidth,
      frame_coordinates.sHeight,
      frame_coordinates.x,
      frame_coordinates.y,
      frame_coordinates.width,
      frame_coordinates.height
    )
    ctx.restore()

    ctx.globalCompositeOperation = 'source-out'

    if (
      this.backgroundCanvas &&
      this.mediaDeviceManager.virtualBackground != DefaultVirtualBackgrounds.systemBlur
    ) {
      ctx.drawImage(
        this.backgroundCanvas,
        this.drawCoordinates.sx,
        this.drawCoordinates.sy,
        this.drawCoordinates.sWidth,
        this.drawCoordinates.sHeight,
        this.drawCoordinates.x,
        this.drawCoordinates.y,
        this.drawCoordinates.width,
        this.drawCoordinates.height
      )
      ctx.restore()
    } else {
      ctx.filter = 'blur(10px)'
      ctx.drawImage(
        frame,
        frame_coordinates.sx,
        frame_coordinates.sy,
        frame_coordinates.sWidth,
        frame_coordinates.sHeight,
        frame_coordinates.x,
        frame_coordinates.y,
        frame_coordinates.width,
        frame_coordinates.height
      )
      ctx.restore()
    }

    // Only overwrite missing pixels.
    ctx.globalCompositeOperation = 'destination-atop'
    ctx.filter = 'blur(0px)'
    ctx.drawImage(
      frame,
      frame_coordinates.sx,
      frame_coordinates.sy,
      frame_coordinates.sWidth,
      frame_coordinates.sHeight,
      frame_coordinates.x,
      frame_coordinates.y,
      frame_coordinates.width,
      frame_coordinates.height
    )
    ctx.restore()
  }

  /**
   * Extract video Dimensions
   */
  getDrawCoordinates(frame: any) {
    let width
    let height
    if (frame.videoWidth > 0) {
      if (
        this.mediaDeviceManager.virtualBackground == DefaultVirtualBackgrounds.systemBlur ||
        this.backgroundCanvas == null
      ) {
        width = frame.videoWidth
        height = frame.videoHeight
      } else {
        width = this.backgroundCanvas.width
        height = this.backgroundCanvas.height
      }

      const ratio = width / frame.videoWidth

      let m_width = frame.videoWidth * ratio
      let m_height = frame.videoHeight * ratio

      let sx = 0
      let sy = height - m_height

      if (m_height > height) {
        m_height = height
        m_width = frame.videoWidth * (m_height / frame.videoHeight)
        sx = (width - m_width) / 2
        sy = 0
      }

      return {
        sx,
        sy,
        sWidth: m_width,
        sHeight: m_height,
        x: 0,
        y: 0,
        width: frame.videoWidth,
        height: frame.videoHeight
      }
    }
  }

  /**
   * Destroy
   */
  destroy() {
    this.mediaDeviceManager.removeListener('virtualBackgroundChanged', this.setBackground)
  }
}
