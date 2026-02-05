<template>
  <button @click="showVideo" class="flex items-center border-l pl-3 font-semibold dark:border-l-gray-600"
    v-if="recorderStatus != SessionRecordingStatus.Pending && recorderStatus != SessionRecordingStatus.Stopped && !(recorderStatus == SessionRecordingStatus.Completed && currentSession?.status == SessionStatus.InProgress)">
    <div class="flex items-center dark:text-black-400" :class="recordingClass">
      <div class="mr-2 relative border-4 border-gray-500 rounded-full inline-block w-[26px] h-[26px] dark:border-gray-600">
        <Fa v-if="recorderStatus != SessionRecordingStatus.Completed" :class="recordingBtnColor" class="absolute-center"
          :icon="['fas', 'circle']" />
        <Fa v-else :class="recordingBtnColor" class="absolute-center ml-[1px]" :icon="['fas', 'play']" />
      </div>
      {{ recordingText }}
    </div>

    <div v-if="recorderTimer" class="ml-3 bg-primary/30 px-1 rounded text-primary dark:text-white dark:bg-black-600">
      {{ useTimer().getTimeRunString(recorderTimer) }}
    </div>
  </button>

  <!-- session recorder modal -->
  <SessionRecorderModal ref="sessionRecorderModal" v-if="currentSession" :session="currentSession" isModal />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

// composables
import useTimer from '@/composables/utils/Timer/useTimer'

// enums
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus';
import SessionStatus from '@/enum/modules/session/SessionStatus';
import TimerType from '@/enum/modules/timer/TimerType';

// stores
import { sessionRecorderStore } from '@/stores/session/session_recorder';
import { sessionStore } from '@/stores/session/session';
import { authStore } from '@/stores/auth';
import { timerStore } from '@/stores/timer';

// common components
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue';

// refs
const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()

// computed
const recorderStatus = computed(() => sessionRecorderStore().recordingStatus)
const currentSession = computed(() => sessionStore().entries.find(i => i.session_id == sessionRecorderStore().sessionId) || sessionStore().currentSession)
const recorderTimer = computed(() => timerStore().entries.find(i => i.timerable_id == currentSession.value?.session_id && i.timerable_type == 'session-recorder' && i.type == TimerType.Stopwatch))
const recordingBtnColor = computed(() => {
  switch (recorderStatus.value) {
    case SessionRecordingStatus.Pending:
    case SessionRecordingStatus.Stopped:
      return 'text-white';
    case SessionRecordingStatus.Recording:
      return 'text-danger';
    case SessionRecordingStatus.Requesting:
      return 'text-gray-500';
    case SessionRecordingStatus.Stopping:
      return 'text-warning';
    case SessionRecordingStatus.Compiling:
      return 'text-primary';
    case SessionRecordingStatus.Completed:
      return 'text-success';
    case SessionRecordingStatus.FailedToCompile:
      return 'text-gray-500';
  }
  return
})

const recordingText = computed(() => {
  switch (recorderStatus.value) {
    case SessionRecordingStatus.Recording:
      return 'Recording...';
    case SessionRecordingStatus.Stopping:
      return 'Uploading recording...';
    case SessionRecordingStatus.Compiling:
      return 'Preparing recording...';
    case SessionRecordingStatus.Completed:
      return 'Recording is ready';
    case SessionRecordingStatus.FailedToCompile:
      return 'Failed to compile recording';
    case SessionRecordingStatus.Paused:
      return 'Recording Paused';
  }

  return
})

const recordingClass = computed(() => {
  const baseClass = '';
  switch (recorderStatus.value) {
    case SessionRecordingStatus.Recording:
    case SessionRecordingStatus.Stopping:
    case SessionRecordingStatus.Compiling:
      return `${baseClass} animate-pulse flex items-center`;
    default:
      return baseClass;
  }
});


const shouldPreventUnload = computed(() => {
  return sessionRecorderStore().recordingStatus == SessionRecordingStatus.Recording || sessionRecorderStore().recordingStatus == SessionRecordingStatus.Stopping
})

// functions
function attemptToPreventUnload(event: BeforeUnloadEvent) {
  if (shouldPreventUnload.value) {
    event.preventDefault();
  }
}
function showVideo() {
  if (currentSession.value?.recording_status == SessionRecordingStatus.Completed) {
    sessionRecorderModal.value?.show()
  }
}

onMounted(() => {
  window.addEventListener('beforeunload', attemptToPreventUnload);
})
onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', attemptToPreventUnload);
})

// watch(() => currentSession.value?.status, (new_value, old_value) => {
//   if (old_value == SessionStatus.InProgress && new_value != SessionStatus.InProgress && currentSession.value?.recording_status == SessionRecordingStatus.Recording && currentSession.value?.last_recorded_by == authStore().user?.user_id) {
//     sessionRecorderStore().stopRecording()
//   }
// })
watch(() => currentSession.value?.session_id, () => {
  if (currentSession.value) {
    timerStore().listen(currentSession.value.session_id, 'session-recorder')
  }
}, { immediate: true })
</script>

<style lang="scss" scoped>
@keyframes bounce {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-5px);
  }
}

.bouncing-dots::after {
  content: '...';
  display: inline-block;
  animation: bounce 2s infinite;
}
</style>