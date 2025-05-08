<template>
  <div class="w-full h-full bg-white rounded border flex flex-col dark:bg-black-700 dark:border-gray-600" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3 flex dark:border-b-gray-600">
      <div class="font-semibold text-lg dark:text-white">Huddle Statistics</div>
      <Filter class="ml-auto" :winWinReport="winWinReport" />
    </div>
    <div class="relative grow">
      <PerfectScrollbar class="w-full h-full p-3" :class="{ '!absolute': !isExport }">
        <Table ref="table" :query="query" :ajaxUrl="'huddles'" identifierField="huddle_id" @loaded="mergeLoaded">
          <template v-slot:header>
            <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                Huddle Name
              </th>
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                Department
              </th>
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                Frequency
              </th>
              <th style="width: 110px" class="px-4 py-2 text-gray-700 border-r text-center font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                Time
              </th>
              <th style="width: 150px" class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                Attendance
              </th>
            </tr>
          </template>
          <template v-slot:body="row">
            <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-white">
              <router-link :to="{ name: 'huddle', params: { huddle_id: row.huddle_id } }">
                {{ row.name }}
              </router-link>
            </td>
            <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
              <p class="whitespace-nowrap" v-if="row.department">
                {{ row.department.name }}
              </p>
            </td>
            <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
              <FrequencyDays :huddle="row" />
            </td>
            <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
              <p class="whitespace-nowrap dark:text-black-400" v-if="row.schedule">
                <TimeSchedule :time="row.schedule" class="ml-1" />
              </p>
            </td>
            <td class="border-b text-base dark:border-b-gray-700">
              <Attendance :huddle="row" />
            </td>
          </template>
        </Table>
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { endOfQuarter, format, parseISO, startOfQuarter } from 'date-fns';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// stores
import { huddleStore } from '@/stores/huddle/huddle';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

// relative components
import FrequencyDays from './components/FrequencyDays.vue';
import Attendance from './components/Attendance.vue';
import Filter from './components/Filter/index.vue';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean
  },
})

// computed
const startDate = computed(() => {
  switch (props.winWinReport.huddle_setting?.scope) {
    case 'quarter-range':
      return props.winWinReport.huddle_setting?.start_date || props.winWinReport.period_start_date
    case 'within-quarter':
      var date = parseISO(props.winWinReport.period_start_date)
      return format(startOfQuarter(date), 'yyyy-MM-dd')
    case 'specific-range':
      return props.winWinReport.huddle_setting?.start_date || props.winWinReport.period_start_date
  }
  return
})
const endDate = computed(() => {
  switch (props.winWinReport.huddle_setting?.scope) {
    case 'quarter-range':
      return props.winWinReport.huddle_setting?.end_date || props.winWinReport.period_end_date
    case 'within-quarter':
      var date = parseISO(props.winWinReport.period_end_date)
      return format(endOfQuarter(date), 'yyyy-MM-dd')
    case 'specific-range':
      return props.winWinReport.huddle_setting?.end_date || props.winWinReport.period_end_date
  }
  return
})
const query = computed(() => {
  let _query: any = {
    eager_loads: ['schedule', 'department', 'userAttendance'],
    eager_load_counts: ['presentAttendances', 'absentAttendances', 'vacationLeaveAttendances', 'sickLeaveAttendances'],
    attendance_scope: {
      user_id: props.winWinReport.user_id,
      start_date: startDate.value,
      end_date: endDate.value,
    },
    user_id: props.winWinReport.user_id,
  }

  if (props.winWinReport.huddle_setting?.is_all_huddles_selected == 0 && props.winWinReport.huddle_setting?.huddle_id) {
    _query.huddle_ids = [props.winWinReport.huddle_setting.huddle_id]
  }

  return _query
})

// functions
function mergeLoaded(data: any) {
  huddleStore().merge(data.data)
}
</script>
