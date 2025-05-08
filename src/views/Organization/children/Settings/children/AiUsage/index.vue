<template>
  <div>
    <div class="p-6 flex items-center">
      <div class="text-lg font-semibold dark:text-white">AI Usage</div>
    </div>

    <div class="px-6 flex mb-6">
      <div>
        <div class="mb-2 dark:text-black-400">Filter Date By</div>
        <ButtonGroup
          v-model="selectedDateFilter"
          :options="dateFilter"
          size="sm"
          class="mr-3 w-[420px]"
        />
      </div>
      <div class="ml-3" v-if="selectedDateFilter == 'day'">
        <div class="mb-2 dark:text-black-400">Select Date</div>
        <DatePicker :form="filter" field="date" :expanded="false" />
      </div>
      <div class="ml-3" v-else-if="selectedDateFilter == 'week'">
        <div class="mb-2 dark:text-black-400">Select Week</div>
        <WeekSelector :filter="filter" />
      </div>
      <div class="ml-3" v-else-if="selectedDateFilter == 'month'">
        <div class="mb-2 dark:text-black-400">Select Month</div>
        <div class="flex gap-3">
          <Select v-model="filter.month" :options="months" size="sm" />
          <Select v-model="filter.year" :options="years" size="sm" />
        </div>
      </div>
    </div>

    <!-- A grid display of Current Month Usage Cost, Total Tokens Consumed, Total Minutes Transcribed, Overall Usage Cost -->
    <div v-if="statistics" class="grid grid-cols-1 md:grid-cols-4 gap-4 px-6 mb-6">
      <div class="bg-white border dark:bg-black-900 dark:border-gray-600 rounded-lg shadow-md p-6">
        <div class="text-lg font-semibold mb-3 dark:text-white">Usage Cost</div>
        <div class="text-2xl font-semibold dark:text-white">
          {{ fm.from(statistics.cost, { symbol: '$' }) }}
        </div>
      </div>
      <div class="bg-white border dark:bg-black-900 dark:border-gray-600 rounded-lg shadow-md p-6">
        <div class="text-lg font-semibold mb-3 dark:text-white">Total Tokens Consumed</div>
        <div class="text-2xl font-semibold dark:text-white">
          {{ useFloat().placeCommas(statistics.tokens) }}
        </div>
      </div>
      <div class="bg-white border dark:bg-black-900 dark:border-gray-600 rounded-lg shadow-md p-6">
        <div class="text-lg font-semibold mb-3 dark:text-white">Total Transcribed Audio</div>
        <div class="text-2xl font-semibold dark:text-white">
          {{
            useDateFormatter().humanReadableTimeStringV2(
              statistics.transcript_audio_duration * 1000,
              '--'
            )
          }}
        </div>
      </div>
    </div>
    <Table
      ref="table"
      :ajaxUrl="'ai_usages'"
      identifierField="ai_usage_id"
      class="border-x-0 text-center dark:bg-black-900"
      tableClass="!bg-transparent"
      :query="queryParams"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 th:border-r dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Model</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Usage</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Cost</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Date</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 dark:text-white dark:border-b-gray-700 dark:border-r-gray-700">
          {{ row.model }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <Usage :aiUsage="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">${{ row.total_cost }}</td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          {{ useDateFormatter().formatDateTime(row.created_at) }}
        </td>
      </template>
    </Table>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch } from 'vue'
import { FormatMoney } from 'format-money-js'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import useFloat from '@/composables/utils/useFloat'

// store
import { aiUsageStore } from '@/stores/ai/ai_usage'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import Usage from './components/Usage.vue'
import { endOfDay, endOfMonth, endOfWeek, getYear, parseISO, startOfDay, startOfMonth, startOfWeek } from 'date-fns'
import WeekSelector from './components/WeekSelector.vue'
import { format, utcToZonedTime } from 'date-fns-tz'

const fm = new FormatMoney({
  decimals: 2
})

// state
const filter = ref(
  new Form({
    date: new Date(),
    month: new Date().getMonth(),
    year: new Date().getFullYear()
  })
)
const table = ref<InstanceType<typeof Table>>()
const statistics = ref<{
  cost: number
  tokens: number
  transcript_audio_duration: number
}>()
const queryParams = computed(() => {
  let _date = typeof filter.value.date == 'object' ? filter.value.date : parseISO(filter.value.date)
  switch (selectedDateFilter.value) {
    case 'all-time':
      return {}
    case 'month':
      _date = new Date(filter.value.year, filter.value.month)
      return {
        date_filter: {
          start_date: format(utcToZonedTime(startOfMonth(_date), 'UTC'), 'yyyy-MM-dd HH:mm:ss'),
          end_date: format(utcToZonedTime(endOfMonth(_date), 'UTC'), 'yyyy-MM-dd HH:mm:ss')
        }
      }
    case 'week':
      return {
        date_filter: {
          start_date: format(utcToZonedTime(startOfWeek(_date), 'UTC'), 'yyyy-MM-dd HH:mm:ss'),
          end_date: format(utcToZonedTime(endOfWeek(_date), 'UTC'), 'yyyy-MM-dd HH:mm:ss'),
        }
      }
    case 'day':
      return {
        date_filter: {
          start_date: format(utcToZonedTime(startOfDay(_date), 'UTC'), 'yyyy-MM-dd HH:mm:ss'),
          end_date: format(utcToZonedTime(endOfDay(_date), 'UTC'), 'yyyy-MM-dd HH:mm:ss'),
        }
      }
  }

  return
})
const selectedDateFilter = ref('month')
const dateFilter = [
  { label: 'Month', value: 'month' },
  { label: 'Week', value: 'week' },
  { label: 'Day', value: 'day' }
]
const months = computed(() => [
  { label: 'January', value: 0 },
  { label: 'February', value: 1 },
  { label: 'March', value: 2 },
  { label: 'April', value: 3 },
  { label: 'May', value: 4 },
  { label: 'June', value: 5 },
  { label: 'July', value: 6 },
  { label: 'August', value: 7 },
  { label: 'September', value: 8 },
  { label: 'October', value: 9 },
  { label: 'November', value: 10 },
  { label: 'December', value: 11 }
])
const years = computed(() => {
  const startYear = getYear(new Date())
  const endYear = 2014
  const years = []

  for (let year = startYear; year >= endYear; year--) {
    years.push({
      label: year,
      value: year,
      isActive: false
    })
  }

  const selectedIndex = years.findIndex((year) => year.value === filter.value.year)
  if (selectedIndex !== -1) {
    years[selectedIndex].isActive = true
  }

  return years
})

let abortController: AbortController | null = null

// functions
function fetchStatistics() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  aiUsageStore()
    .fetchStatistics(queryParams.value, abortController)
    .then((data: any) => {
      statistics.value = data
    })
}

onMounted(() => {
  fetchStatistics()
})

watch(() => filter.value.date, () => {
  // set month and year
  let _date = typeof filter.value.date == 'object' ? filter.value.date : parseISO(filter.value.date)
  filter.value.month = _date.getMonth()
  filter.value.year = _date.getFullYear()
})
watch(
  () => queryParams.value,
  () => {
    fetchStatistics()
  }
)
</script>
