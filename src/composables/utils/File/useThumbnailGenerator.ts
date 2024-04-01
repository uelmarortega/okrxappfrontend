import PDFPreviewGenerate from '@/lib/PDFPreviewGenerator'
import { useDataURLToBlob } from './useDataURLToBlob'

export const useThumbnailGenerator = () => {
  function generateThumbnail(file: File) {
    switch (file.type) {
      case 'image/jpeg':
      case 'image/png':
        return Promise.resolve(file)
      case 'video/mp4':
        return generateVideoThumbnail(file)
      case 'application/pdf':
        return generatePDFThumbnail(file)
      default:
        return Promise.resolve(null)
    }
  }

  function generateVideoThumbnail(file: File) {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas')
      const video = document.createElement('video')
      video.autoplay = true
      video.src = URL.createObjectURL(file)
      video.currentTime = 3
      let done = false

      video.onplay = () => {
        if (!done) {
          video.pause()
          canvas.width = video.videoWidth
          canvas.height = video.videoHeight
          canvas.getContext('2d')?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight)

          done = true
          // destroy video element
          video.pause()
          video.src = ''
          video.load()

          resolve(useDataURLToBlob().getDataURLToBlob(canvas.toDataURL('image/jpeg')))
        }
      }
    })
  }

  function generatePDFThumbnail(file: File) {
    return new Promise((resolve) => {
      PDFPreviewGenerate(file).then((dataURL: any) => {
        resolve(useDataURLToBlob().getDataURLToBlob(dataURL))
      })
    })
  }

  return {
    generateThumbnail,
    generateVideoThumbnail,
    generatePDFThumbnail,
  }
}
