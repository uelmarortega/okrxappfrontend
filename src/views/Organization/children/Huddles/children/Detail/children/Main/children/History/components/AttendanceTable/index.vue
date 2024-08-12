<template>
  <div class="bg-white rounded hover:shadow">
    <div class="flex p-3 items-center">
      <div>
        <div class="text-sm text-gray-500">
          Conducted at
        </div>
        <div>
          {{ useDateFormatter().formatDate(session.started_at, 'h:mm a dd MMMM yyyy') }}
        </div>
      </div>

      <div class="ml-auto flex">
        <button @click="transcriptionModal?.show()" class="flex items-center px-3 font-semibold border-r"
          v-if="session.transcription_status == TranscriptionStatus.Completed">
          <div class="mr-2">
            <Fa :icon="['fad', 'comments']" />
          </div>
          View Transcription
        </button>
        <button @click="showVideo" class="flex items-center px-3 font-semibold"
          v-if="session.recording_status != 'pending'">
          <div class="mr-2 relative border-4 border-gray-500 rounded-full inline-block w-[26px] h-[26px]">
            <Fa v-if="recorderStatus != SessionRecordingStatus.Completed" :class="recordingBtnColor"
              class="absolute-center" :icon="['fas', 'circle']" />
            <Fa v-else :class="recordingBtnColor" class="absolute-center ml-[1px]" :icon="['fas', 'play']" />
          </div>
          {{ recordingText }}
        </button>

        <VideoPlayerModal ref="videoPlayerModal" :videoUrl="session.video_recording_url" />
        <TranscriptionModal ref="transcriptionModal" :session="session" />
      </div>
    </div>
    <Table ref="table" :items="sessionAttendances" identifierField="session_attendance_id" class="border bg-white">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Team Member
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          <Participant :sessionAttendance="row" />
        </td>
      </template>
    </Table>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref } from 'vue';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance';

// types
import type { Session } from '@/types/Session/Session';

// common components
import Table from '@/components/atomic-design/atoms/Table.vue'
import VideoPlayerModal from '@/components/atomic-design/molecules/VideoPlayerModal.vue';
import TranscriptionModal from '@/components/atomic-design/molecules/Session/TranscriptionModal/index.vue';

// relative components
import Participant from './components/Participant.vue'
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus';
import TranscriptionStatus from '@/enum/modules/session/TranscriptionStatus';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// refs
const videoPlayerModal = ref<InstanceType<typeof VideoPlayerModal>>()
const transcriptionModal = ref<InstanceType<typeof TranscriptionModal>>()

// computed
const sessionAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.session_id === props.session.session_id && i.role != 'observer'))
const recorderStatus = computed(() => props.session.recording_status)
const recordingBtnColor = computed(() => {
  switch (recorderStatus.value) {
    case SessionRecordingStatus.Pending:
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
  }

  return
})

// functions
function showVideo() {
  if (props.session.recording_status == SessionRecordingStatus.Completed) {
    videoPlayerModal.value?.show()
  }
}
</script>