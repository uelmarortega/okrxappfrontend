// npm dependencies
import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import axios from 'axios'
// @ts-ignore
import { RecordRTCPromisesHandler } from 'recordrtc'
import { VideoStreamMerger } from 'video-stream-merger'

import { useFileUploader } from '@/composables/utils/File/useFileUploader'
import { sessionStore } from './session'
import { videoRoomStore } from '../video_room/video_room'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import type { Session } from '@/types/Session/Session'
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus'
import useSessionRecorderTimer from '@/composables/pinia/Session/useSessionRecorderTimer'
import useTimer from '@/composables/utils/Timer/useTimer'
import TimerStatus from '@/enum/modules/timer/TimerStatus'

export const sessionTranscriberStore = defineStore('session_transcriber', () => {
  const currentSessionId = ref()
  const recorder = ref()
  const stream = ref<MediaStream | null>()
  const recordingChunks = ref<Array<any>>([])
  const uploadInterval = ref()
  const isUploading = ref(false)
  const merger = ref()
  const originalAudioStream = ref()
  const recordingGroupName = ref()
  const recording_interval_in_seconds = 2
  let last_spoken_timestamp = 0

  // computed
  const sessionStatus = computed(() => {
    let session: Session | undefined | null = sessionStore().currentSession

    if (currentSessionId.value) {
      session = sessionStore().entries.find((i) => i.session_id === currentSessionId.value)
    }

    return session?.status
  })
  const timer = computed(() => useSessionRecorderTimer().getTimer(currentSessionId.value))

  // functions
  function startRecording() {
    currentSessionId.value = sessionStore().currentSession?.session_id

    if (!merger.value) {
      return new Promise<void>((resolve) => {
        useSessionRecorderTimer()
          .fetchTimer(currentSessionId.value)
          .then(() => {
            //  @ts-ignore
            merger.value = new VideoStreamMerger({
              width: 0,
              height: 0,
              fps: 0,
              clearRect: false,
              // @ts-ignore
              audioContext: null
            })

            merger.value.start()

            mergeCurrentUserAudio()

            recordingGroupName.value =
              timer.value?.status == TimerStatus.InProgress
                ? useTimer().getTotalTimeRun(timer.value) + '-' + new Date().getTime()
                : 'undefined-' + new Date().getTime()
            recorder.value = createRecorder(merger.value.result)
            recorder.value.startRecording().then(() => {
              resolve()
            })

            const recording_interval = setInterval(() => {
              if (sessionStore().currentSession?.status == SessionStatus.InProgress) {
                const _recorder = recorder.value
                const chunk_name = `${
                  recordingGroupName.value
                }--audio-recording_chunk_${new Date().getTime()}.ogg`
                const should_upload_chunk =
                  videoRoomStore().webrtc?.mainHandle?.soundMeter?.isSpeaking ||
                  new Date().getTime() - last_spoken_timestamp <=
                    (recording_interval_in_seconds + 1) * 1000

                if (!should_upload_chunk) {
                  recordingGroupName.value =
                    timer.value?.status == TimerStatus.InProgress
                      ? useTimer().getTotalTimeRun(timer.value) + '-' + new Date().getTime()
                      : 'undefined-' + new Date().getTime()
                }

                recorder.value?.stopRecording().then(async () => {
                  if (should_upload_chunk) {
                    addRecordingChunk({
                      blob: await _recorder.getBlob(),
                      name: chunk_name
                    })
                  }

                  _recorder.destroy()
                })

                recorder.value = createRecorder(merger.value.result)
                recorder.value.startRecording()
              } else {
                clearInterval(recording_interval)
              }
            }, 1000 * recording_interval_in_seconds)

            startUploadInterval()
          })
      })
    }
  }

  function createRecorder(stream: MediaStream) {
    return new RecordRTCPromisesHandler(stream, {
      type: 'audio',
      mimeType: 'audio/ogg; codecs=opus'
    })
  }

  function startUploadInterval() {
    clearInterval(uploadInterval.value)
    uploadInterval.value = setInterval(() => {
      if (!isUploading.value && recordingChunks.value.length > 0) {
        const recording_chunk = recordingChunks.value[0]
        uploadRecordingChunk(recording_chunk).then(() => {
          recordingChunks.value = recordingChunks.value.filter(
            (chunk) => chunk.name != recording_chunk.name
          )

          if (
            recordingChunks.value.length == 0 &&
            sessionStatus.value != SessionStatus.InProgress
          ) {
            clearInterval(uploadInterval.value)
            recorder.value = null
          }
        })
      }
    }, 1000 * recording_interval_in_seconds)
  }

  function addRecordingChunk(chunk: any) {
    recordingChunks.value.push(chunk)
  }

  function uploadRecordingChunk({ blob, name }: { blob: Blob; name: string }) {
    return new Promise<void>((resolve) => {
      isUploading.value = true

      const file = new File([blob], name, {
        type: 'audio/ogg; codecs=opus'
      })

      useFileUploader()
        .uploadFile(file)
        .then((response: any) => {
          acknowledgeRecordingChunk({
            file_key: response.key,
            file_name: file.name
          })
          resolve()
          isUploading.value = false
        })
        .catch(() => {
          isUploading.value = false
        })
    })
  }

  function acknowledgeRecordingChunk(payload: { file_key: string; file_name: string }) {
    return axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/api/sessions/${
        currentSessionId.value
      }/acknowledge_audio_recording_chunk`,
      payload
    )
  }

  async function stopRecording() {
    if (recorder.value) {
      const chunk_name = `${
        recordingGroupName.value
      }--audio-recording_chunk_${new Date().getTime()}.ogg`
      const should_upload_chunk =
        videoRoomStore().webrtc?.mainHandle?.soundMeter?.isSpeaking ||
        new Date().getTime() - last_spoken_timestamp <= (recording_interval_in_seconds + 1) * 1000

      if (!should_upload_chunk) {
        recordingGroupName.value =
          timer.value?.status == TimerStatus.InProgress
            ? useTimer().getTotalTimeRun(timer.value) + '-' + new Date().getTime()
            : 'undefined-' + new Date().getTime()
      }

      recorder.value.stopRecording().then(async () => {
        if (should_upload_chunk) {
          addRecordingChunk({
            blob: await recorder.value.getBlob(),
            name: chunk_name
          })
        }

        recorder.value.destroy()
      })

      stopCurrentStream()
    }
  }

  function stopCurrentStream() {
    if (stream.value) {
      stream.value.getTracks().map((track) => {
        track.stop()
      })
      stream.value = null
    }

    if (merger.value) {
      merger.value.stop()
      merger.value.destroy()
    }

    merger.value = null
    originalAudioStream.value = null
  }

  function mergeCurrentUserAudio() {
    if (merger.value?.result && videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result) {
      console.log('add audio stream to merger')
      const _stream = videoRoomStore().webrtc?.mainHandle.audioStream?.merger?.result

      if (_stream) {
        merger.value.addStream(_stream, {})

        originalAudioStream.value = _stream
      }
    }
  }

  watch(
    () => [videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result],
    () => {
      mergeCurrentUserAudio()
    },
    { immediate: true }
  )
  watch(
    () => videoRoomStore().webrtc?.mainHandle?.soundMeter?.isSpeaking,
    (value) => {
      if (!value) {
        last_spoken_timestamp = new Date().getTime()
      }
    }
  )

  return {
    startRecording,
    stopRecording,
    recordingChunks,
    recorder
  }
})
