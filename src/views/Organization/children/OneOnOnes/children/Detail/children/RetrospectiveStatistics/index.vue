<template>
  <div class="p-4">
    <div class="container" v-if="oneOnOne">
      <div class="text-lg font-semibold mb-5 dark:text-white">Retrospective Statistics</div>

      <div class="relative grow">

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

          <Overview class="mb-3" :query="query" :oneOnOne="oneOnOne" style="height: 120px" />
          <MeetingLogs :query="query" :oneOnOne="oneOnOne" @status="handleStatusFilter" />
        </div>

      </div>
    </div>
    <div v-else class="absolute-center text-center">
      <LoaderPlaceholder />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { endOfMonth, endOfQuarter, endOfWeek, endOfYear, format, startOfMonth, startOfQuarter, startOfWeek, startOfYear } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// stores
import { authStore } from '@/stores/auth'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'


// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';


// relative components
import Overview from './components/Overview/index.vue'
import MeetingLogs from './components/MeetingLogs/index.vue'


const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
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

const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)

const query = computed(() => {
  const baseQuery = {
    user_id: member.value?.user_id,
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

const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))


function handleStatusFilter(status: any) {
  selectedStatusFilter.value = status
}
</script>
