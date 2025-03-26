<template>
  <div class="h-full">
    <div class="p-3 page-report">
      <div class="flex items-center mb-4 relative z-2">
        <h5 class="page-title mr-3 flex mt-1  dark:text-white">
          Retrospectives Overview
        </h5>
      </div>
      <div class="relative z-2">
        <Filters :query="query" :activeView="activeView" @viewForChart="viewForChart" />
      </div>
      <div>
        <!-- @vue-ignore -->
        <Overview :activeView="activeView" :statistics="retroStatistic" :isLoading="isLoading" />
      </div>

      <div class="chart">
        <!-- @vue-ignore -->
        <Charts :height="400" :statistics="retroStatistic" :chartData="retroChart" :query="query" :dateView="view" />
      </div>

      <div class="pt-0">
        <div class="flex mb-2 items-center mb-3">
          <h6 class="font-regular dark:text-black-400">Retrospectives</h6>
          <div class="relative flex ml-2">
            <Input v-model="query.search"
              class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
              placeholder="Search retrospectives" :debounce="500" style="width: 300px" />
            <div class="absolute inset-y-0 right-2 flex items-center">
              <Fa :icon="['fal', 'search']" class="text-gray-600 dark:text-black-400" />
            </div>
          </div>

          <div class="ml-auto flex items-center">
            <!-- @vue-ignore -->
            <ButtonGroup v-model="query.status" :options="statusFilter" size="sm" class="mr-3" />
            <!-- @vue-ignore -->
            <ButtonGroup v-model="query.role" :options="roleOptions" size="sm" class="mr-3" />
            <Select @update:model-value="handleSort" :options="sortFilter" size="sm" hasAppended />
            <div class="input-group-append">
              <Button color="light" class="rounded-none rounded-r-md py-[0.5rem] dark:!bg-black-600 dark:focus:ring-0"
                @click="switchOrder" size="xs">{{
                  query.order_direction
                }}</Button>
            </div>

            <!-- <div v-tippy="'print table'" @click="print">
              <Fa :icon="['fal', 'print']" class="text-gray-700" />
            </div> -->
          </div>
        </div>


        <div class="py-7">
          <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'retrospectives'"
            identifierField="win_win_report_id" @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded"
            :tableClass="'reports-table'" id="printableTable">
            <template v-slot:header>
              <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                  Status
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                  Schedule
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
                  Leader/facilitators</th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
                  Members
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                  Board Name
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                  Average Time Display
                </th>
                <th class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                  Action
                </th>
              </tr>
            </template>

            <template v-slot:body="row">
              <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                <Status :retrospective="row" :schedule="row.schedule" />
              </td>
              <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                <p class="whitespace-nowrap flex" v-if="row.schedule">
                  {{ useDateFormatter().formatDate(row.schedule.start_date) }}
                </p>
              </td>
              <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                <MemberListView :members="row.retrospective_facilitators" :moduleType="'retrospective'" />
              </td>
              <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                <MemberListView :members="row.retrospective_users" :moduleType="'retrospective'" />
              </td>
              <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                <div class="flex items-center">
                  <img :src="retroImage(row)" class="retro-format-image" />
                  <div class="ml-3 mr-auto">
                    <p class="mb-0 text-primary dark:text-white">{{ row.name }}</p>
                    <p v-if="row.retrospective_format" class="mb-0 text-gray-500 dark:text-black-400">
                      {{ row.retrospective_format.name }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                {{ sessionDurationCalculation(row.average_session_duration) }}
              </td>
              <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                <Action :retrospective="row" @removed="reload" />
              </td>
            </template>
          </Table>
          <div v-else class="grow mb-20 flex flex-col justify-center items-center">
            <p class="text-center text-lg font-semibold dark:text-black-400">No Retrospectives available.</p>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, onMounted } from 'vue'
import { Button } from 'flowbite-vue'
// import { useRoute, useRouter } from 'vue-router';
import {
  format,
  endOfWeek,
  startOfWeek,
  subMonths,
  subWeeks,
  startOfQuarter,
  subQuarters,
  endOfQuarter,
  startOfYear,
  endOfYear,
  subYears,
} from "date-fns";

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { retrospectiveStore } from '@/stores/retrospective/retrospective';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'


// relative components
import Filters from './components/Filters/index.vue'
import Overview from './components/Overview/index.vue'
import Status from '@/views/Organization/children/Retrospectives/children/List/components/Status.vue'
import Action from '@/views/Organization/children/Retrospectives/children/List/components/Action/index.vue'
import Charts from './components/Charts/index.vue'

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const isLoading = ref(false)

// const route = useRoute();
// const router = useRouter();

const query = ref({
  search: null,
  role: null,
  order_by: null,
  user_ids: null,
  leadership_coach_ids: null,
  facilitator_ids: null,
  department_ids: null,
  statuses: null,
  formats: null,
  order_direction: 'ASC',

  session_date_range: {
    from: null,
    to: null,
  },

  eager_loads: [
    'retrospectiveFormat',
    'retrospectiveFacilitators',
    'retrospectiveFacilitators.user',
    'retrospectiveFacilitators.user.profile',
    'retrospectiveUsers',
    'retrospectiveUsers.user',
    'retrospectiveUsers.user.profile',
    'authRetrospectiveUser',
    'schedule',
    'latestSession',
    'averageDuration',
  ],
  eager_load_counts: ['retrospectiveUsers', 'retrospectiveActionItems'],
})


const statusFilter = computed(() => [
  { label: 'All', value: null },
  { label: 'On-schedule', value: 'pending' },
  { label: 'In-progress', value: 'in-progress' },
  { label: 'Completed', value: 'completed' }
])
const roleOptions = computed(() => [
  { label: 'All', value: null },
  { label: 'Facilitator', value: 'facilitator' },
  { label: 'Contributor', value: 'contributor' },
])
const sortFilter = computed(() => [
  { label: 'Sort By Field', value: null },
  { label: 'Name', value: 'name' },
  { label: 'Status', value: 'status' },
  { label: 'Schedule', value: 'schedule' }
])

const retroStatistic = computed(() => retrospectiveStore().statisticNumbers)
const retroChart = computed(() => retrospectiveStore().statisticCharts)

// prev range for query
const prevRange = computed(() => {
  let fromDate, toDate;
  switch (activeView.value) {
    case 'week':
      fromDate = getPrevWeekFrom.value;
      toDate = getPrevWeekTo.value;
      break;
    case 'month':
      fromDate = getPrevMonthFrom.value;
      toDate = getPrevMonthTo.value;
      break;
    case 'quarter':
      fromDate = getPrevQtrFrom.value;
      toDate = getPrevQtrTo.value;
      break;
    case 'year':
      fromDate = getPrevYearFrom.value;
      toDate = getPrevYearTo.value;
      break;
    default:
      return;
  }

  let session_date_range = {
    "from": fromDate,
    "to": toDate
  };

  return session_date_range
})

// prev ranges
const getPrevWeekFrom = computed(() => format(subWeeks(startOfWeek(retrospectiveStore().currentDate, { weekStartsOn: 0 }), 1), 'yyyy-MM-dd'));
const getPrevWeekTo = computed(() => format(subWeeks(endOfWeek(retrospectiveStore().currentDate, { weekStartsOn: 0 }), 1), 'yyyy-MM-dd'));
const getPrevMonthFrom = computed(() => format(subMonths(retrospectiveStore().currentMonth, 1), "yyyy-MM-01"))

const getPrevMonthTo = computed(() => {
  const endOfMonth = retrospectiveStore().endOfMonth;
  const lastDayOfPrevMonth = new Date(endOfMonth.getFullYear(), endOfMonth.getMonth(), 0);
  const formattedDate = format(lastDayOfPrevMonth, "yyyy-MM-dd");
  return formattedDate;
});

//get prev quarters
const getPrevQtrFrom = computed(() => format(subQuarters(startOfQuarter(retrospectiveStore().startOfQuarter), 1), 'yyyy-MM-dd'));
const getPrevQtrTo = computed(() => format(subQuarters(endOfQuarter(retrospectiveStore().endOfQuarter), 1), 'yyyy-MM-dd'));

const getPrevYearFrom = computed(() => format(subYears(startOfYear(retrospectiveStore().currentDate), 1), 'yyyy-MM-dd'));
const getPrevYearTo = computed(() => format(subYears(endOfYear(retrospectiveStore().currentDate), 1), 'yyyy-MM-dd'));

const activeView = computed(() => retrospectiveStore().filterView)
const view = ref('all-time')
const defaultTime = computed(() => {
  if (activeView.value != 'all-time') {
    return {
      session_date_range: query.value.session_date_range
    }
  }
  return
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  retrospectiveStore().merge(data.data)
}

// fetch numbers
function fetchRetroStatisticNumbers() {
  isLoading.value = true

  let computedNumbers: any = {
    user_ids: query.value.user_ids,
    facilitator_ids: query.value.facilitator_ids,
    leadership_coach_ids: query.value.leadership_coach_ids,
    department_ids: query.value.department_ids,
    statuses: query.value.statuses,
    formats: query.value.formats,

    // session_date_range: query.value.session_date_range
  }

  if (view.value !== 'all-time') {
    computedNumbers.session_date_range = query.value.session_date_range
  }

  retrospectiveStore().fetchRetroStatisticNumbers(computedNumbers).then(() => {
    isLoading.value = false
  })
}

// fetch previous numbers
function fetchPrevStatisticNumbers() {
  isLoading.value = true

  let computedNumbers = {
    user_ids: query.value.user_ids,
    facilitator_ids: query.value.facilitator_ids,
    leadership_coach_ids: query.value.leadership_coach_ids,
    department_ids: query.value.department_ids,
    statuses: query.value.statuses,
    formats: query.value.formats,

    session_date_range: JSON.stringify(prevRange.value)
  }

  retrospectiveStore().fetchPreviousRetroStatisticNumbers(computedNumbers).then(() => {
    isLoading.value = false
  })
}


function fetchStatisticCharts() {
  isLoading.value = true

  let computedNumbers = {
    user_ids: query.value.user_ids,
    facilitator_ids: query.value.facilitator_ids,
    leadership_coach_ids: query.value.leadership_coach_ids,
    department_ids: query.value.department_ids,
    statuses: query.value.statuses,
    formats: query.value.formats,

    ...defaultTime.value
  }

  retrospectiveStore().fetchRetroStatisticCharts(computedNumbers).then(() => {
    isLoading.value = false
  })
}

function handleSort(sort: any) {
  query.value.order_by = sort
}

function switchOrder() {
  query.value.order_direction = query.value.order_direction == 'ASC' ? 'DESC' : 'ASC'
}

function fetchData() {

  fetchRetroStatisticNumbers()
  if (activeView.value != 'all-time') {
    fetchPrevStatisticNumbers()
    fetchStatisticCharts()
  }
}

function toggleView(data: any) {
  console.log("toggle", data)
}

function viewForChart(data: any) {
  view.value = data
}

function reload() {
  table.value?.fetch()
}

function retroImage(retro: any) {
  return retro.retrospective_format?.img || '/images/placeholder-image.png'
}

function sessionDurationCalculation(average: any) {
  average = average / 1000;

  const hours = Math.floor(average / 3600);
  const minutes = Math.floor((average % 3600) / 60);
  const formattedHrs = String(hours).padStart(2, "0");
  const formattedMins = String(minutes).padStart(2, "0");

  return `${formattedHrs}h ${formattedMins}m`;
}

watch(
  [query, activeView, defaultTime],
  () => {
    // listens query changes
    fetchData()
  },
  { deep: true }
)

onMounted(() => {
  fetchData()
})

</script>

<style lang="scss" scoped>
.retro-format-image {
  width: 40px;
  height: 40px;
  border-radius: 0.35rem;
  object-fit: cover;
}
</style>