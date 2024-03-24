export const useVideo = () => {
  function generateVideoDuration(file: File) {
    return new Promise((resolve) => {
      // check file type is video
      if (!file.type.startsWith('video')) {
        resolve(0)
      }
      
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

  function getFileTypeHumanReadable(type: string) {
    if (type == 'application/pdf') {
      return 'pdf'
    } else {
      return type.split('/')[0]
    }
  }

  return {
    generateVideoDuration,
    getFileTypeHumanReadable
  }
}
