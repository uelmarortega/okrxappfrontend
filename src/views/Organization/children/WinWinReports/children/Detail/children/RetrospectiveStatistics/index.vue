<template>
  <div class="w-full h-full bg-white rounded border flex flex-col dark:bg-black-700 dark:border-gray-600" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3 dark:border-b-gray-600">
      <div class="font-semibold text-lg dark:text-white">Retrospective Statistics</div>
    </div>

    <div class="relative grow">
      <PerfectScrollbar class="w-full h-full p-3" :class="{ '!absolute': !isExport }">
        <div>
          <div class="text-gray-500 mb-3 dark:text-black-400">
            All statistics shown are your records only, and not from the overall team performance.
          </div>
          <div class="mb-4">
            <div class="mb-2 dark:text-black-400">
              Date Filter
            </div>


            <!-- filter -->
            <div class="flex items-center whitespace-nowrap">
              <ButtonGroup v-model="selectedDateFilter" :options="dateFilter" size="sm" class="mr-3 w-[420px]" />
            </div>
          </div>

          <Overview class="mb-3" :query="query" :winWinReport="winWinReport" style="height: 120px" />
          <MeetingLogs :query="query" :winWinReport="winWinReport" @status="handleStatusFilter" />
        </div>
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { endOfMonth, endOfQuarter, endOfWeek, endOfYear, format, startOfMonth, startOfQuarter, startOfWeek, startOfYear } from 'date-fns'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// stores
import { authStore } from '@/stores/auth'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import Overview from './components/Overview/index.vue'
import MeetingLogs from './components/MeetingLogs/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean
  },
})

const dateFilter = [
  { label: 'All Time', value: 'all-time' },
  { label: 'This Week', value: 'week' },
  { label: 'This Month', value: 'month' },
  { label: 'This Quarter', value: 'quarter' },
  { label: 'This Year', value: 'year' }
]

const selectedDateFilter = ref('all-time')
const selectedStatusFilter = ref();
const currentOrganization = computed(() => authStore().currentOrganization)
const getDateRange = (startFn: any, endFn: any) => ({
  session_date_range: JSON.stringify({
    "from": format(startFn(new Date()), 'yyyy-MM-dd'),
    "to": format(endFn(new Date()), 'yyyy-MM-dd'),
  }),
});

const query = computed(() => {
  const baseQuery = {
    user_id: props.winWinReport.user_id,
    client_ids: currentOrganization.value.organization_id == 1 ? [] : [currentOrganization.value.organization_id],
    status: selectedStatusFilter.value == 'all' ? [] : selectedStatusFilter.value
  };

  switch (selectedDateFilter.value) {
    case 'week':
      Object.assign(baseQuery, getDateRange(startOfWeek, endOfWeek))
      break;
    case 'month':
      Object.assign(baseQuery, getDateRange(startOfMonth, endOfMonth))
      break;
    case 'quarter':
      Object.assign(baseQuery, getDateRange(startOfQuarter, endOfQuarter))
      break;
    case 'year':
      Object.assign(baseQuery, getDateRange(startOfYear, endOfYear))
      break;
  }

  return baseQuery;
});

function handleStatusFilter(status: any) {
  selectedStatusFilter.value = status
}
</script>
