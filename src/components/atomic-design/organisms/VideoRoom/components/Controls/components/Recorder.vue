<template>
  <div>
    <button @click="toggleRecord" v-tippy="{ content: recordingBtnTooltip }"
      class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
      :class="recordingBtnColor">
      <Fa :icon="['fas', 'record-vinyl']" />
    </button>
    <Teleport to="body" v-if="sessionRecorderStore().recordingStatus == 'requesting' || isBusy">
      <div class="fixed h-full w-full bg-black/50 top-0 left-0 z-[100] flex">
        <div class="w-[600px] mx-auto my-auto bg-white shadow-sm rounded p-5">
          <div class="text-center">
            <Fa :icon="['fas', 'camera-circle']" size="7x" class=" text-gray-400" />
            <div class="text-lg my-3"> Start Recording </div>
            <div class="mb-3">
              Record this call to review later.
            </div>

            <div>
              Please wait...
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
<script setup lang="ts">
// stores
import useSessionRecorder from '@/composables/pinia/Session/useSessionRecorder';
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus';
import { sessionStore } from '@/stores/session/session';
import { sessionRecorderStore } from '@/stores/session/session_recorder';
import { computed, onMounted, ref } from 'vue';

// refs
const isBusy = ref(false);

// computed
const recordingBtnColor = computed(() => {
  switch (sessionRecorderStore().recordingStatus) {
    case 'pending':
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
  switch (sessionRecorderStore().recordingStatus) {
    case 'pending':
      return 'Start Recording';
    case 'recording':
      return 'Recording in progress (Click to stop)';
    case 'requesting':
      return 'Requesting to start recording';
    case 'stopping':
      return 'Processing';
  }

  return
})

// methods
function toggleRecord() {
  isBusy.value = true
  if (sessionRecorderStore().recordingStatus == 'recording') {
    sessionRecorderStore().stopRecording()
    .finally(() => {
      isBusy.value = false
    })
  } else if (sessionRecorderStore().recordingStatus == 'pending') {
    sessionRecorderStore().startRecording()
    .finally(() => {
      isBusy.value = false
    })
  }
}

onMounted(() => {
  console.log(sessionRecorderStore().recorder)
  console.log(sessionRecorderStore().recordingStatus)
  if (sessionRecorderStore().recordingStatus != SessionRecordingStatus.Pending && sessionRecorderStore().recorder == null) {
    // put recording back to pending if the recorder has not been initiated yet
    console.log("update the status")
    useSessionRecorder().setRecordingStatus(SessionRecordingStatus.Pending)
  }
})
</script>