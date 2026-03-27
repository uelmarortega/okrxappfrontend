<template>
  <div>
    <button :disabled="sessionRecorderStore().isLoading" v-if="recordingStatus == SessionRecordingStatus.Pending || recordingStatus == SessionRecordingStatus.Stopped || recordingStatus == SessionRecordingStatus.Completed"
      @click="toggleRecord" v-tippy="{ content: 'Start Recording' }"
      class="active:opacity-75 w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
      :class="recordingBtnColor">
      <Fa :icon="['fas', 'record-vinyl']" />
    </button>
    <button :disabled="sessionRecorderStore().isLoading"
      v-else-if="recordingStatus == SessionRecordingStatus.Paused || recordingStatus == SessionRecordingStatus.Recording"
      @click="toggleRecord" v-tippy="{ content: recordingBtnTooltip }"
      class="active:opacity-75 text-danger w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center">
      <Fa :icon="['fas', 'circle']" />
    </button>

    <!-- <button :disabled="sessionRecorderStore().isLoading" v-show="recordingStatus == SessionRecordingStatus.Paused"
      @click="togglePauseContinue" v-tippy="{ content: 'Continue Recording' }"
      class="active:opacity-75 text-white w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center">
      <Fa :icon="['fal', 'circle-play']" />
    </button>
    <button :disabled="sessionRecorderStore().isLoading" v-show="recordingStatus == SessionRecordingStatus.Recording"
      @click="togglePauseContinue" v-tippy="{ content: 'Pause Recording' }"
      class="active:opacity-75 text-white w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center">
      <Fa :icon="['fas', 'pause']" />
    </button> -->

    <Teleport to="body" v-if="isBusy">
      <div class="fixed h-full w-full bg-black/50 top-0 left-0 z-[100] flex">
        <div class="w-[600px] mx-auto my-auto bg-white rounded p-5 dark:bg-black-700 shadow-lg border">
          <div class="text-center">
            <Fa :icon="['fas', 'camera-circle']" size="7x" class=" text-gray-400 dark:text-black-400" />
            <div class="text-lg my-3 dark:text-white"> Start Recording</div>
            <div class="mb-3 dark:text-black-400">
              Record this call to review later.
            </div>

            <div class="dark:text-black-400">
              Please wait...
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import Swal from 'sweetalert2'

// composables
import useSessionRecorder from '@/composables/pinia/Session/useSessionRecorder';

// enums
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus';

// stores
import { sessionRecorderStore } from '@/stores/session/session_recorder';
import { sessionStore } from '@/stores/session/session';
import { authStore } from '@/stores/auth';
import { userStore } from '@/stores/user';
import useIVSRecording from '@/composables/utils/Session/useIVSRecording';
import type { Session } from '@/types/Session/Session';

// refs
const isBusy = ref(false);

const ivsRecording = useIVSRecording()

// computed
const isAllowedToRecord = computed(() => {
  const session = sessionStore().currentSession
  return session?.last_recorded_by == null || session?.last_recorded_by == authStore().user?.user_id || session.recording_status == SessionRecordingStatus.Pending || session.recording_status == SessionRecordingStatus.Stopped
})
const currentRecorder = computed(() => userStore().entries.find(i => i.user_id == sessionStore().currentSession?.last_recorded_by))
const recordingStatus = computed(() => sessionStore().currentSession?.recording_status)
const recordingBtnColor = computed(() => {
  switch (recordingStatus.value) {
    case 'pending':
    case 'stopped':
    case 'completed':
      return 'text-white';
    case 'recording':
      return 'text-danger';
    case 'requesting':
      return 'text-gray-500';
    case 'stopping':
      return 'text-warning';
  }

  return
})
const recordingBtnTooltip = computed(() => {
  return isAllowedToRecord.value ? 'Recording in progress (Click to stop)' : `${currentRecorder.value?.profile?.first_name} is recording this call`;
})

// methods
function toggleRecord() {
  isBusy.value = true
  if (recordingStatus.value == 'recording' || recordingStatus.value == SessionRecordingStatus.Paused) {
    if (isAllowedToRecord.value) {
      ivsRecording.stopRecording()
      isBusy.value = false
    } else {
      isBusy.value = false
      Swal.fire('Unavailable', `${currentRecorder.value?.profile?.first_name} is currently recording.`, 'warning')
    }
  } else if (recordingStatus.value == 'pending' || recordingStatus.value == 'stopped' || recordingStatus.value == 'completed') {
    ivsRecording.startRecording(sessionStore().currentSession as Session)
    .catch((err) => {
      console.error(err)
      // check if NotAllowedError: Permission denied by user
      if(err.message.includes('Permission denied by user')) {
        toast.warning('User has cancelled the recording.')
      } else {
        Swal.fire('Error', 'Failed to start recording', 'error')
      }
    })
    .finally(() => {
      isBusy.value = false
    })
  }
}

onMounted(() => {
  if (recordingStatus.value != SessionRecordingStatus.Pending && sessionRecorderStore().recorder == null) {
    // put recording back to pending if the recorder has not been initiated yet
    useSessionRecorder().setRecordingStatus(SessionRecordingStatus.Stopped)
  }

  /**
   * Recording Feature should only available to GoTeam Org
   */
  if (sessionRecorderStore().startRecordingImmediately && authStore().isCurrentOrganizationGoTeam) {
    sessionRecorderStore().startRecordingImmediately = false
    toggleRecord()
  }
})

onBeforeUnmount(() => {
  ivsRecording.stopRecording()
})
</script>