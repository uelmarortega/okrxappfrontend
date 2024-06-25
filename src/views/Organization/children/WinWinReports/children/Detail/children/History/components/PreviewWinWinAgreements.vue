<template>
  <div>
    <p class="mb-1 font-semibold text-[15px]">Previous WIN:WIN Schedule</p>
    <h6 class="mb-2">Completed Reviews</h6>
    <Table ref="" :query="query" :ajaxUrl="'win_win_reports'" identifierField="win_win_report_id"
      @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50">
          <th class="px-4 py-3 w-[150px] text-gray-700 border-r font-bold text-sm">Status</th>
          <th class="px-4 py-3 w-[248px] text-gray-700  border-r font-bold  text-sm">Date</th>
          <th class="px-4 py-3 w-[248px] text-gray-700  border-r font-bold  text-sm">Title</th>
          <th class="px-4 py-3 w-[248px] text-gray-700  border-r font-bold text-sm">Facilitator</th>
          <th class="px-4 py-3 w-[100px] text-gray-700  border-r font-bold text-sm">Duration</th>
          <th class="px-4 py-3 w-[248px] text-gray-700  font-bold text-sm">Action</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="px-3 py-3 border-r text-center">
          <div class="capitalize p-1 rounded-md" :class="row.status">
            {{ row.status }}
          </div>
        </td>
        <td class="px-3 py-3 border-r text-base text-center">{{ format(new Date(row.schedule.start_date), 'dd MMMM yyyy') }}</td>
        <td class="px-3 py-3 border-r text-base">{{ row.name }}</td>
        <td class="px-3 py-3 border-r text-base flex">
          <UserAvatar :user="row.facilitator" :size="35" class="w-9 mr-2 items-center" />
          <div class="flex flex-col">
            <span class="text-[14px] font-semibold text-gray-700">{{ row.facilitator.profile.full_name }}</span>
            <span class="text-gray-600">{{ Position.extractPositionTitle(row.facilitator) }} </span>

          </div>
        </td>
        <td class="px-3 py-3 border-r text-base text-center">
          {{ convertDuration(row.latest_session?.timers[0]?.time_run_in_milliseconds) }}
        </td>
        <td class="px-3 py-3 border-r text-center">
          <router-link
            :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: row.win_win_report_id } }"
            class="whitespace-nowrap border px-3 py-1 rounded text-primary bg-white">
            View
            <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
          </router-link>
        </td>
      </template>
    </Table>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, computed } from "vue";
import { format } from "date-fns";

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

//common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

//lib
import Position from '@/lib/Position'

//store
import { winWinReportStore } from "@/stores/win_win/win_win_report";

//type
import type { User } from '@/types/User/User'

const props = defineProps({
  user: {
    type: Object as PropType<User>,
    required: true
  }
})

const noData = ref(false)

const userId = computed(() => {
  return props.user.user_id
})

const query = ref({
  status: 'completed',
  user_id: userId.value,
  eager_loads: ['schedule', 'facilitator.profile', 'latestSession.timers'],
  order_by: 'schedule',
  order_direction: 'desc',
})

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