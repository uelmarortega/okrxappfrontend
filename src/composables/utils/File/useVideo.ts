export const useVideo = () => {
  function generateVideoDuration(file: File) {
    return new Promise((resolve) => {
      const video = document.createElement('video')
      video.autoplay = true
      video.src = URL.createObjectURL(file)
      video.currentTime = 3
      let done = false

      video.onplay = () => {
        if (!done) {
          video.pause()
          done = true
          
          resolve(video.duration)

          // destroy video element
          video.pause()
          video.src = ''
          video.load()
          
        }
      }
    })
  }

  return {
    generateVideoDuration
  }
}
