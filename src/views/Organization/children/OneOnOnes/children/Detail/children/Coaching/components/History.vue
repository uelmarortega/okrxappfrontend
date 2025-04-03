<template>
  <div>
    <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'coaching_logs'" identifierField="coaching_log_id"
      @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">Log No</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">Status</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">Purpose</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">Coaching Date</th>
          <th class="px-4 py-2 text-gray-700 text-left font-bold text-base dark:bg-black-700 dark:text-black-400">Period Covered</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          {{ formattedLog(row) }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 flex justify-center dark:border-b-gray-700 dark:border-r-gray-700">
          <div>
            <div v-if="row?.session.status === 'in-progress'" class="__in-progress __report-status">
              In-progress
            </div>
            <div v-if="row?.session.status === 'completed'" class="__completed __report-status">
              Conducted
            </div>
            <div v-else-if="row?.session.status === 'stopped'" class="__draft __report-status">
              Stopped
            </div>
            <div v-else-if="row?.session.status === 'pending'"
              class="__report-status border border-gray-500 bg-gray-300 text-gray-500">
              Pending
            </div>
            <div v-else-if="row?.session.status === 'missed'" class="__missed __report-status">
              Missed
            </div>
          </div>
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <span v-if="row.purpose == null" class="text-gray-500">
            No purpose provided
          </span>
          <span v-else>
            {{ row.formatted_purpose }}
          </span>
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <div class="text-primary" :class="{ '!text-gray-500': row?.session.status == 'pending' }">
            <RouterLink target="_blank" :to="sessionRedirect(row)"
              :class="{ 'pb-4': row?.session.status == 'pending' || row?.session.status == 'missed' }">
              {{ formattedDate(row) }}
            </RouterLink>
          </div>
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <span v-if="formattedPeriodRange(row) === 'No date period covered'" class="text-gray-500">
            {{ formattedPeriodRange(row) }}
          </span>
          <span v-else>
            {{ formattedPeriodRange(row) }}
          </span>
        </td>
      </template>
    </Table>

    <div v-else class="pt-10">
      <div class="flex flex-col items-center">
        <img class="mr-2 mb-10" src="@/assets/images/empty_list/no-1on1.svg" />
        <p class="text-2xl font-normal mb-4 text-slate-700 dark:text-black-400">No Coaching Log History</p>
        <p class="text-[15px] font-normal text-slate-600 dark:text-black-400">Currently, there are no coaching logs available. Once a
          coaching
          log is recorded,</p>
        <p class="text-[15px] font-normal text-slate-600 dark:text-black-400">you'll be able to review past discussions, responses,
          feedback,
          and action points</p>
        <p class="text-[15px] font-normal text-slate-600 dark:text-black-400">to keep track of your team and stay aligned with your goals.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'
import { format, parseISO } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { CoachingLog } from '@/types/Macro/CoachingLog'

// stores
import { coachingLogStore } from '@/stores/macro/coaching_log'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object,
  },
  query: {
    type: Object,
    default: () => ({})
  },
})

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)

function formattedPeriodRange(log: CoachingLog) {
  const startDate = log.coaching_period_start_date;
  const endDate = log.coaching_period_end_date;

  // Check if both dates are present
  if (!startDate || !endDate) {
    return 'No date period covered';
  }

  // Parse and format the dates
  const formattedStartDate = format(parseISO(startDate), 'd MMM y');
  const formattedEndDate = format(parseISO(endDate), 'd MMM y');

  return `${formattedStartDate} - ${formattedEndDate}`;
}

function formattedLog(log: CoachingLog) {
  if (log) {
    if (log.coaching_log_id < 1000) {
      return ('0000' + log.coaching_log_id).slice(-4)
    } else {
      return log.coaching_log_id
    }
  }
  return;
}

function formattedDate(log: CoachingLog) {
  return format(parseISO(log?.session.started_at || log?.session.session_date), 'cccc, LLL do, yyyy')
}

function sessionRedirect(log: CoachingLog) {
  return { name: 'one_on_one.coaching', params: { one_on_one_id: log?.session.sessionable_id }, query: { session_date: log?.session.session_date } }
}

// methods
function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}
function mergeLoaded(data: any) {
  coachingLogStore().merge(data.data)
}
function reload() {
  table.value?.fetch()
}

onMounted(() => {
  // making sure new logs are added if there's new generated
  reload()
})
</script>


<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  width: 100px;

  &.__pending {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }

  &.__draft {
    color: #ffa953;
    border: 1px solid #ffa953;
    background-color: #ffa95333;
  }

  &.__in-progress {
    color: #ffa953;
    border: 1px solid #ffa953;
    background-color: #ffa95333;
  }


  &.__missed {
    color: #ff4e66;
    border: 1px solid #ff4e66;
    background-color: #ffa95333;
  }

  &.__completed {
    color: #4D11F6;
    border: 1px solid #4D11F6;
    background-color: #4d11f62e;
  }
}
</style>