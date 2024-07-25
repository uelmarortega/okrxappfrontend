import { useFileUploader } from '@/composables/utils/File/useFileUploader'
import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const sessionRecorderStore = defineStore('session_recorder', () => {
  const recorder = ref<MediaRecorder>()
  const stream = ref<MediaStream>()

  function captureScreen() {
    return new Promise<MediaStream>((resolve) => {
      navigator.mediaDevices
        .getDisplayMedia({
          video: true,
          audio: true
        })
        .then((_stream) => {
          stream.value = _stream
          resolve(_stream)
        })
    })
  }

  function startRecording() {
    captureScreen().then((_stream) => {
      recorder.value = new MediaRecorder(_stream, { mimeType: 'video/webm;codecs=vp9' })

      recorder.value.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          uploadChunk(event.data)
        }
      }
    })
  }

  function uploadChunk(chunk: Blob) {
    const file = new File([chunk], `recording_chunk_${new Date().getTime()}.webm`, {
      type: 'video/webm'
    })

    useFileUploader()
      .uploadFile(file)
      .then((response) => {
        //
      })
  }

  function acknowledgeRecordingChunk() {
    axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/`)
  }

  return {
    startRecording
  }
})
