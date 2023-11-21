import { useDataURLToBlob } from "./useDataURLToBlob"

export const useThumbnailGenerator = () => {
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

  return {
    generateVideoThumbnail
  }
}
