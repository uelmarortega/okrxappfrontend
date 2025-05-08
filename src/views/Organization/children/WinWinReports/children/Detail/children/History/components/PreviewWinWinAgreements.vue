<template>
  <div>
    <p class="mb-1 font-semibold text-[15px] dark:text-black-400">Previous WIN:WIN Schedule</p>
    <h6 class="mb-2 dark:text-black-400">Completed Reviews</h6>
    <Table ref="" :query="query" :ajaxUrl="'win_win_reports'" identifierField="win_win_report_id"
      @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50 dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-3 w-[150px] text-gray-700 font-bold text-sm dark:text-black-400 border-r dark:border-r-gray-700">Playback Session</th>
          <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm dark:text-black-400 border-r dark:border-r-gray-700">Status</th>
          <th class="px-4 py-3 w-[150px] text-gray-700 font-bold text-sm dark:text-black-400 border-r dark:border-r-gray-700">Date</th>
          <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm dark:text-black-400 border-r dark:border-r-gray-700">Title</th>
          <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm dark:text-black-400 border-r dark:border-r-gray-700">Facilitator</th>
          <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm dark:text-black-400 border-r dark:border-r-gray-700">Duration</th>
          <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm dark:text-black-400">Action</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="px-3 py-3 border-r dark:border-r-gray-700 dark:border-b-gray-700 text-center">
          <div @click="handleViewRecording(row.latest_session, row)"
            v-tippy="isSessionComplete(row.latest_session) ? 'View Session Recording' : 'Playback Unavailable'">
            <div class="p-1 px-2 rounded inline-block" :class="statusClass(row.latest_session)">
              <Fa :icon="['fas', 'play']" class="text-white text-sm" />
            </div>
          </div>
        </td>
        <td class="px-3 py-3 text-center border-r dark:border-r-gray-700 dark:border-b-gray-700">
          <div class="capitalize p-1 rounded-md" :class="row.status">
            {{ row.status }}
          </div>
        </td>
        <td class="px-3 py-3 border-r dark:border-r-gray-700 dark:border-b-gray-700 border-b text-base dark:text-black-400">
          {{ format(new Date(row.schedule.start_date), 'dd MMMM yyyy') }}
        </td>
        <td class="px-3 py-3 border-r dark:border-r-gray-700 dark:border-b-gray-700 border-b text-base dark:text-black-400">
          {{ row.name }}
        </td>
        <td class="px-3 py-3 text-base flex dark:border-b-gray-700 border-b border-r text-base dark:text-black-400 dark:border-r-gray-700">
          <UserAvatar :user="row.facilitator" :size="35" class="w-9 mr-2 items-center" />
          <div class="flex flex-col">
            <span class="text-[14px] font-semibold text-gray-700 dark:text-white">{{ row.facilitator.profile.full_name }}</span>
            <span class="text-gray-600 dark:text-black-400">{{ Position.extractPositionTitle(row.facilitator) }} </span>
          </div>
        </td>
        <td class="text-center px-3 py-3 border-r dark:border-r-gray-700 dark:border-b-gray-700 border-b text-base dark:text-black-400">
          {{ convertDuration(row.latest_session?.timers[0]?.time_run_in_milliseconds) }}
        </td>
        <td class="px-3 py-3 text-base text-center">
          <router-link
            :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: row.win_win_report_id } }"
            class="whitespace-nowrap border px-3 py-1 rounded text-primary bg-white dark:bg-black-600 dark:border-gray-600 dark:text-white">
            View
            <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
          </router-link>
        </td>
      </template>
    </Table>
  </div>

  <!-- session recorder modal -->
  <!-- @vue-ignore -->
  <SessionRecorderModal ref="sessionRecorderModal" :actionableData="winWinData"
    :actionableId="winWinData.win_win_report_id" :actionableType="Model.WinWinReport" :session="sessionData" />
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, computed } from "vue";
import { format } from "date-fns";

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// enums
import Model from '@/enum/modules/Model';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue';

//lib
import Position from '@/lib/Position'

//store
import { winWinReportStore } from "@/stores/win_win/win_win_report";

//type
import type { User } from '@/types/User/User'
import type { Session } from '@/types/Session/Session'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

const props = defineProps({
  user: {
    type: Object as PropType<User>,
    required: true
  },
})


const noData = ref(false)
const userId = computed(() => {
  return props.user.user_id
})

const query = ref({
  status: 'completed',
  user_id: userId.value,
  eager_loads: ['schedule', 'facilitator.profile', 'latestSession.timers', 'latestSession.attendances'],
  order_by: 'schedule',
  order_direction: 'desc',
})


// Declare reactive references
const winWinData = ref({});
const sessionData = ref({});
const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()

// session recorder
const isSessionComplete = (session: Session) => {
  if (session) {
    return session.status === 'completed' &&
      session.transcription_status === 'completed' &&
      session.recording_status === 'completed';
  }
  return false
}

const statusClass = (session: Session) =>
  isSessionComplete(session) ? 'bg-primary' : 'bg-gray-300 dark:bg-black-700';

const handleViewRecording = (session: Session, winWinReportData: WinWinReport) => {
  if (isSessionComplete(session)) {
    // Update the modal data before showing it
    winWinData.value = winWinReportData;
    sessionData.value = session;
    sessionRecorderModal.value?.show();
  }
};


function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  winWinReportStore().merge(data.data)
}

function convertDuration(duration: null | number) {
  if (!duration || duration == 0) {
    return '--'
  }

  return useDateFormatter().humanReadableTimeStringV2(duration)
}

</script>
<style scoped>
.completed {
  color: #4D11F6;
  border: 1px solid #4D11F6;
  background-color: #4d11f62e;
}

.on-schedule {
  color: #5cb85c;
  border: 1px solid #5cb85c;
  background-color: rgba(52, 209, 136, 0.2);
}

.draft {
  color: #FFA953;
  border: 1px solid #FFA953;
  background-color: rgba(255, 169, 83, 0.2);
}
</style>