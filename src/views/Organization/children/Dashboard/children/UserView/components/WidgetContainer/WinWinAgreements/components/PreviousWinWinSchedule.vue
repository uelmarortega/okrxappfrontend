<template>
  <div>
    <p class="text-base font-semibold my-2">Previous WIN:WIN Schedule</p>
    <PerfectScrollbar class="h-full">
      <Table ref="table" :query="query" :ajaxUrl="'win_win_reports'" identifierField="win_win_report_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50">
            <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm border-r">Status</th>
            <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm border-r">Date</th>
            <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm border-r">Title</th>
            <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm ">Facilitator</th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="px-3 py-3 text-center text-base border-r">
            <Status :status="row.status" />
          </td>
          <td class="px-3 py-3 border-r border-b text-base">{{ format(new Date(row.schedule.start_date), 'dd MMMM yyyy')
            }}</td>
          <td class="px-3 py-3 border-r botder-b text-base">{{ row.name }}

            <div @click="handleViewRecording(row.latest_session, row)" class="mt-2"
              v-tippy="isSessionComplete(row.latest_session) ? 'View Session Recording' : 'Playback Unavailable'">
              <div class="p-1 px-2 rounded inline-block" :class="statusClass(row.latest_session)">
                <Fa :icon="['fas', 'play']" class="text-white text-sm" />
              </div>
            </div>

          </td>
          <td class="px-3 py-3 text-base flex">
            <div class="relative hover:z-1">
              <UserAvatar :id="row.facilitator_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32"
                :user="row.facilitator" v-tippy="{
        content: `<span class='capitalize text-sm'>${row.facilitator.profile?.full_name} </br>(${row.facilitator.profile?.role ? row.facilitator.profile.role : 'Unassigned'}) </span>`,
        placement: 'top'
      }" />
            </div>
            <div class="flex flex-col ml-3">
              <span class="text-[14px] font-semibold text-gray-700">{{ row.facilitator.profile.full_name }}</span>
              <span class="text-gray-600">{{ Position.extractPositionTitle(row.facilitator) }} </span>

            </div>

          </td>
        </template>
      </Table>
    </PerfectScrollbar>

    <!-- session recorder modal -->
    <!-- @vue-ignore -->
    <SessionRecorderModal ref="sessionRecorderModal" :actionableData="winWinData"
      :actionableId="winWinData.win_win_report_id" :actionableType="Model.WinWinReport" :session="sessionData" />

  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, computed } from "vue";
import { format } from "date-fns";
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

//common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue';


//lib
import Position from '@/lib/Position'

//store
import { winWinReportStore } from "@/stores/win_win/win_win_report";

// enums
import Model from '@/enum/modules/Model';

//type
import type { User } from '@/types/User/User'
import type { Session } from '@/types/Session/Session'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    required: true
  }
})

const noData = ref(false)

const userId = computed(() => {
  return props.current_member.user_id
})

const query = ref({
  status: 'completed',
  user_id: userId.value,
  eager_loads: ['schedule', 'facilitator.profile', 'latestSession.attendances'],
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
  isSessionComplete(session) ? 'bg-primary' : 'bg-gray-300';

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

</script>
<style scoped>
.completed {
  color: #0275d8;
  border: 1px solid #0275d8;
  background-color: rgba(21, 96, 246, 0.2);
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