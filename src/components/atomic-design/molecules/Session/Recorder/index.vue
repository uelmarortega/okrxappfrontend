<template>
  <div class="container">
    <!-- check if there is recording_stream_key. it means it is IVS Recording -->
    <div v-if="session.recording_stream_key">
      <IVSRecordings :session="session" />
    </div>
    <VideoPlayback v-else-if="session.recording_status == SessionRecordingStatus.Completed"
      :videoUrl="session?.video_recording_url" :session="session" :is-modal="isModal" :start-time="startTimeDuration" />
    <div v-else class="bg-gray-200 p-3 rounded text-center text-gray-500 dark:bg-black-800">
      No Playback Video Available
    </div>

    <Participation :session="session" v-if="session.sessionable_type === Model.OneOnOne" />

    <!-- menu -->
    <div class="line-nav flex border-b relative my-5 dark:border-b-gray-600">
      <div v-for="(item, index) in navItems" :key="index" class="nav-item px-3 py-2 cursor-pointer" :class="view === item.view ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500'
        " @click="view = item.view">
        <Fa :icon="item.icon" class="text-gray-400 mr-1 dark:text-black-400" :class="[{ 'text-primary dark:text-white': view === item.view }]" />
        {{ item.label }}
      </div>
    </div>

    <div class="mt-5" v-if="
      session.transcription_status != TranscriptionStatus.Completed &&
      session.transcription_status != TranscriptionStatus.FailedToCompile &&
      session.transcription_status != TranscriptionStatus.FailedToTranscribe
    ">
      <div id="unable-to-access-page">
        <div class="text-center mb-1 animate-pulse">
          <Fa :icon="['fal', 'comment-dots']" size="5x" class="dark:text-black-400" />
        </div>
        <div class="text-center">
          <div class="text-semibold dark:text-black-400">Transcription is in progress. Please wait...</div>
        </div>
      </div>
    </div>

    <div class="mt-5" v-else-if="
      session.transcription_status == TranscriptionStatus.FailedToCompile ||
      session.transcription_status == TranscriptionStatus.FailedToTranscribe
    ">
      <div id="unable-to-access-page">
        <div class="text-center mb-1 text-danger/50">
          <Fa :icon="['fas', 'heart-crack']" size="5x" class="dark:text-black-400" />
        </div>
        <div class="text-center">
          <div class="text-semibold dark:text-black-400">Transcription has failed.</div>
          <div class="text-gray-500 dark:text-black-400">We apologize for this error</div>
        </div>
      </div>
    </div>

    <div v-else>
      <div v-if="isFetchingSession" class="pt-5 w-full">
        <LoaderPlaceholder />
      </div>

      <div v-else>
        <div v-if="view === 'transcript'">
          <!-- <div class="bg-amber-100 p-4 rounded">
            <div class="flex">
              <div class="mr-3">
                <Fa :icon="['fal', 'triangle-exclamation']" class="text-amber-500" />
              </div>
              <div>
                <div class="text-amber-900 font-semibold mb-4">
                  Disclaimer: Transcription Feature (Beta)
                </div>
                <div class="text-amber-700">
                  Thank you for using our Transcription feature, currently in its beta phase. Please
                  note
                  that as this feature is still under development, you may experience the following issues:
                  <span v-if="!isShowMore" class="underline font-semibold cursor-pointer" @click="isShowMore = true">see
                    more</span>

                  <div v-if="isShowMore" class="mt-4">
                    <ol style="list-style: initial; margin: initial; padding: initial;">
                      <li><b>Transcript Accuracy</b>: The transcript generated may not be fully accurate, especially when
                        dealing with specialized jargon, diverse accents, or challenging audio conditions.</li>
                      <li><b>Timestamp Discrepancies</b>: There may be inconsistencies between playback timestamps and the
                        corresponding transcript timestamps.
                      </li>
                      <li><b>Language Limitations</b>: Transcriptions may be incorrect or unavailable for portions of the
                        session conducted in languages other than English, such as Bisaya or Tagalog.</li>
                    </ol>

                    <div class="mt-4">
                      We appreciate your understanding as we continue to improve this feature. Your feedback is invaluable
                      in
                      helping us enhance its performance and reliability.
                      <span class="underline font-semibold cursor-pointer" @click="isShowMore = false">see less</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> -->
          <!-- transcript -->

          <!-- transcript only shows if recording status is completed or the user click the screen record button -->
          <Transcript :session="session" @start-duration="redirectDuration"
            v-if="session.recording_status === SessionRecordingStatus.Completed" />

          <div v-else class="bg-gray-200 p-3 rounded text-center text-gray-500 dark:bg-black-800 dark:text-black-400">
            No transcript available. The members have not recorded the session.
          </div>

        </div>
        <div v-else-if="view === 'summary'">
          <!-- summary -->
          <Summary :session="session" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, watch, computed } from 'vue'

// types
import type { Session } from '@/types/Session/Session'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// enums
import TranscriptionStatus from '@/enum/modules/session/TranscriptionStatus'
import Model from '@/enum/modules/Model'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import VideoPlayback from './components/VideoPlayback.vue'
import Transcript from './components/Transcript/index.vue'
import Summary from './components/Summary/index.vue'
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus'
import Participation from './components/Participation/index.vue'
import IVSRecordings from './components/IVSRecordings.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isModal: {
    type: Boolean
  },
  isSummaryVisible: {
    type: Boolean,
    default: true
  }
})

const isFetchingSession = ref(true)
const view = ref('summary')
const startTimeDuration = ref(0)

// computed
const navItems = computed(() => {
  let items = [{ label: 'Transcript', view: 'transcript', icon: ['fas', 'message-lines'] }]

  if (props.isSummaryVisible) {
    items = [
      { label: 'Summary', view: 'summary', icon: ['fas', 'sparkles'] },
      { label: 'Transcript', view: 'transcript', icon: ['fas', 'message-lines'] }
      // { label: 'Notes', view: 'notes', icon: ['fas', 'notes'], },
    ]
  }

  return items
})

function fetchSessionAttendance() {
  return sessionAttendanceStore()
    .get({
      params: {
        session_id: props.session.session_id,
        eager_loads: ['user.profile']
      },
      use_fetch_history: true
    })
}

function redirectDuration(duration: number) {
  startTimeDuration.value = duration
}

onMounted(async () => {
  isFetchingSession.value = true

  if (props.session.transcription_status == TranscriptionStatus.Completed) {
    await fetchSessionAttendance()
  }

  isFetchingSession.value = false


  if (!props.isSummaryVisible) {
    view.value = 'transcript'
  }
})

watch(
  () => props.session.transcription_status,
  () => {
    if (props.session.transcription_status == TranscriptionStatus.Completed) {
      isFetchingSession.value = true
      fetchSessionAttendance()
      .then(() => {
        isFetchingSession.value = false
      })
    }
  }
)
</script>

<style lang="scss" scoped>
.nav-item {
  position: relative;
  padding-bottom: 0.5rem;
  /* Adjust this value as needed */
}

.border-indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
</style>
