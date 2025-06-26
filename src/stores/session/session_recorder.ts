// npm dependencies
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import axios from 'axios'
// @ts-ignore
import { RecordRTCPromisesHandler } from 'recordrtc'
import { VideoStreamMerger } from 'video-stream-merger'

import { useFileUploader } from '@/composables/utils/File/useFileUploader'
import { sessionStore } from './session'
import { videoRoomStore } from '../video_room/video_room'
import useSessionRecorder from '@/composables/pinia/Session/useSessionRecorder'
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus'
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'
import type RemoteFeed from '@/lib/WebRtc/Handles/RemoteFeed'
import useSessionRecorderTimer from '@/composables/pinia/Session/useSessionRecorderTimer'

export const sessionRecorderStore = defineStore('session_recorder', () => {
  const currentSessionId = ref()
  const recorder = ref()
  const stream = ref<MediaStream | null>()
  const recordingChunks = ref<Array<any>>([])
  const uploadInterval = ref()
  const isUploading = ref(false)
  const videoStreamMerger = ref()
  const originalAudioStream = ref()
  const use_session_recorder = useSessionRecorder()
  const recording_interval_in_seconds = 10
  const isLoading = ref(false)
  const startRecordingImmediately = ref(false)
  let recording_interval: any

  function startRecording() {
    currentSessionId.value = sessionStore().currentSession?.session_id
    use_session_recorder.setSessionId(currentSessionId.value)

    return new Promise<void>((resolve, reject) => {
      use_session_recorder
        .setRecordingStatus('pending')
        .then(() => {
          captureScreen()
            .then(async () => {
              await useSessionRecorderTimer().startTimer(currentSessionId.value)

              use_session_recorder.setRecordingStatus(SessionRecordingStatus.Recording)

              recorder.value = createRecorder(videoStreamMerger.value.result)
              recorder.value.startRecording().then(() => {
                resolve()
              })

              recording_interval = setInterval(() => {
                if (
                  use_session_recorder.recordingStatus.value == SessionRecordingStatus.Recording
                ) {
                  const _recorder = recorder.value
                  recorder.value?.stopRecording().then(async () => {
                    addRecordingChunk({
                      blob: await _recorder.getBlob(),
                      timestamp: new Date().getTime()
                    })

                    _recorder.destroy()
                  })

                  recorder.value = createRecorder(videoStreamMerger.value.result)
                  recorder.value.startRecording()
                } else {
                  clearInterval(recording_interval)
                }
              }, 1000 * recording_interval_in_seconds)

              startUploadInterval()
            })
            .catch(reject)
        })
        .catch(reject)
    })
  }

  function pauseRecording() {
    useSessionRecorderTimer().pauseTimer(currentSessionId.value)
    isLoading.value = true

    use_session_recorder.setRecordingStatus(SessionRecordingStatus.Paused)

    clearInterval(recording_interval)

    if (use_session_recorder.recordingStatus.value == SessionRecordingStatus.Recording) {
      const _recorder = recorder.value
      recorder.value?.stopRecording().then(async () => {
        addRecordingChunk({
          blob: await _recorder.getBlob(),
          timestamp: new Date().getTime()
        })

        _recorder.destroy()
        isLoading.value = false
      })
    } else {
      isLoading.value = false
    }
  }

  function continueRecording() {
    isLoading.value = true

    use_session_recorder.setRecordingStatus(SessionRecordingStatus.Recording)

    return new Promise<void>((resolve) => {
      useSessionRecorderTimer()
        .startTimer(currentSessionId.value)
        .then(() => {
          recorder.value = createRecorder(videoStreamMerger.value.result)
          recorder.value.startRecording().then(() => {
            isLoading.value = false
            resolve()
          })

          recording_interval = setInterval(() => {
            if (use_session_recorder.recordingStatus.value == SessionRecordingStatus.Recording) {
              const _recorder = recorder.value
              recorder.value?.stopRecording().then(async () => {
                addRecordingChunk({
                  blob: await _recorder.getBlob(),
                  timestamp: new Date().getTime()
                })

                _recorder.destroy()
              })

              recorder.value = createRecorder(videoStreamMerger.value.result)
              recorder.value.startRecording()
            } else {
              clearInterval(recording_interval)
              isLoading.value = false
            }
          }, 1000 * recording_interval_in_seconds)
        })
    })
  }

  async function stopRecording() {
    useSessionRecorderTimer().pauseTimer(currentSessionId.value)
    use_session_recorder.setRecordingStatus(SessionRecordingStatus.Stopping)

    recorder.value.stopRecording().then(async () => {
      addRecordingChunk({ blob: await recorder.value.getBlob(), timestamp: new Date().getTime() })

      recorder.value.destroy()
    })

    stopCurrentStream()
  }

  function captureScreen() {
    return new Promise<MediaStream>((resolve, reject) => {
      navigator.mediaDevices
        .getDisplayMedia({
          audio: true,
          selfBrowserSurface: "include",
          video: {
            frameRate: {
              max: 30
            }
          },
        } as any)
        .then((_stream) => {
          // Get the settings of the video track
          const settings = {
            height: 0,
            width: 0
          }

          const video_element = document.createElement('video')
          video_element.srcObject = _stream
          video_element.play()

          video_element.addEventListener('loadedmetadata', () => {
            settings.height = video_element.videoHeight
            settings.width = video_element.videoWidth

            video_element.srcObject = null
            video_element.pause()
            video_element.load()

            // initialize VideoStreamMerger
            // @ts-ignore
            videoStreamMerger.value = new VideoStreamMerger({
              width: settings.width,
              height: settings.height
            })

            // add stream
            videoStreamMerger.value.addStream(_stream, {
              x: 0,
              y: 0,
              width: settings.width,
              height: settings.height
            })

            videoStreamMerger.value.start()

            stream.value = _stream
            resolve(_stream)

            // detect screenshare ended
            _stream.getVideoTracks()[0].onended = () => {
              stopRecording()
            }

            mergeCurrentUserAudio()

            // merge remote stream audio
            videoRoomStore().webrtc?.remoteFeeds.map((remote_feed) => {
              if (remote_feed.type == RemoteFeedType.Audio && remote_feed.stream) {
                const _stream = remote_feed.stream.clone()
                console.log(
                  'merge remote audio1 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++',
                  _stream
                )
                videoStreamMerger.value.addStream(_stream, {})
              }
            })

            videoRoomStore().webrtc?.on('audioAvailable', (remote_feed: RemoteFeed) => {
              console.log(remote_feed)
              if (remote_feed.type == RemoteFeedType.Audio && remote_feed.stream) {
                const _stream = remote_feed.stream.clone()
                console.log(
                  'merge remote audio1 =============================================================================================================================================',
                  _stream
                )
                videoStreamMerger.value.addStream(_stream, {})
              }
            })
          })
        })
        .catch(() => {
          reject()
          use_session_recorder.setRecordingStatus(SessionRecordingStatus.Pending)
        })
    })
  }

  function createRecorder(stream: MediaStream) {
    return new RecordRTCPromisesHandler(stream, {
      type: 'video',
      mimeType: 'video/webm; codecs=vp8'
    })
  }

  function startUploadInterval() {
    clearInterval(uploadInterval.value)
    uploadInterval.value = setInterval(() => {
      if (!isUploading.value && recordingChunks.value.length > 0) {
        const recording_chunk = recordingChunks.value[0]
        uploadRecordingChunk(recording_chunk).then(() => {
          recordingChunks.value = recordingChunks.value.filter(
            (chunk) => chunk.timestamp != recording_chunk.timestamp
          )

          if (
            use_session_recorder.recordingStatus.value == SessionRecordingStatus.Stopping &&
            recordingChunks.value.length == 0
          ) {
            clearInterval(uploadInterval.value)
            use_session_recorder.setRecordingStatus(SessionRecordingStatus.Stopped)
            recorder.value = null
          }
        })
      }
    }, 1000 * 3)
  }

  function addRecordingChunk(chunk: any) {
    recordingChunks.value.push(chunk)
  }

  function uploadRecordingChunk({ blob, timestamp }: { blob: Blob; timestamp: string }) {
    return new Promise<void>((resolve) => {
      isUploading.value = true

      const file = new File([blob], `recording_chunk_${timestamp}.webm`, {
        type: 'video/webm; codecs=vp8'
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
      }/acknowledge_recording_chunk`,
      payload
    )
  }

  function stopCurrentStream() {
    if (stream.value) {
      stream.value.getTracks().map((track) => {
        track.stop()
      })
      stream.value = null
    }

    if (videoStreamMerger.value) {
      videoStreamMerger.value.stop()
      videoStreamMerger.value.destroy()
    }

    originalAudioStream.value = null
  }

  function mergeCurrentUserAudio() {
    if (
      videoStreamMerger.value?.result &&
      videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result
    ) {
      const _stream = videoRoomStore().webrtc?.mainHandle.audioStream?.merger?.result
      videoStreamMerger.value.addStream(_stream, {})

      originalAudioStream.value = _stream
    }
  }

  watch(
    () => [videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result],
    () => {
      mergeCurrentUserAudio()
    }
  )

  return {
    startRecording,
    pauseRecording,
    continueRecording,
    stopRecording,
    ...use_session_recorder,
    recordingChunks,
    recorder,
    isLoading,
    startRecordingImmediately
  }
})
