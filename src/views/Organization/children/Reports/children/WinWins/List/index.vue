<template>
  <div class="h-full">
    <div class="p-3 page-report">
      <div class="flex items-center relative z-2">
        <h5 class="page-title mr-3 flex mt-1 dark:text-white">
          WIN:WIN Agreements Overview
        </h5>
      </div>
      <div class="relative z-2">
        <Filters :query="query" :activeView="activeView" @viewForChart="viewForChart"
          @view-for-member-status="viewForMemberStatus" />
      </div>
      <div>
        <!-- @vue-ignore -->
        <Overview :activeView="activeView" :statistics="winWinStatistic" :isLoading="isLoading" />
      </div>

      <div class="chart">
        <!-- @vue-ignore -->
        <Charts :height="400" :statistics="winWinStatistic" :chartData="winWinChart" :query="query" :dateView="view" />
      </div>


      <div class="mb-5">
        <div class="content">
          <div class="line-nav flex border-b dark:border-b-gray-600">
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="resultView == 'team-members' ? 'active text-primary border-b-2 border-primary dark:text-white dark:border-white' : 'text-gray-500'"
              @click="resultView = 'team-members'">Team Members</div>
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="resultView == 'win-win-reports' ? 'active text-primary border-b-2 border-primary dark:text-white dark:border-white' : 'text-gray-500'"
              @click="resultView = 'win-win-reports'">WIN:WIN Reports</div>
          </div>

          <div class="pt-5">
            <div class="pt-0" v-if="resultView == 'team-members'">
              <!-- @vue-ignore -->
              <TeamMembers :status-query="query.user_status" :users-query="query.user_ids" :activeView="activeView"
                @member-status="viewForMemberStatus" />
            </div>

            <div class="pt-0" v-if="resultView == 'win-win-reports'">
              <div class="flex mb-2 items-center mb-3">
                <h6 class="font-regular dark:text-black-400">WIN:WIN Reports</h6>
                <div class="relative flex ml-2">
                  <Input v-model="query.search"
                    class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
                    placeholder="Search team member, leader or clients" :debounce="500" style="width: 300px" />
                  <div class="absolute inset-y-0 right-2 flex items-center">
                    <Fa :icon="['fal', 'search']" class="text-gray-600" />
                  </div>
                </div>

                <div class="ml-auto flex items-center">
                  <!-- @vue-ignore -->
                  <ButtonGroup v-model="query.auth_role" :options="roleFilter" size="sm" class="mr-3" />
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
                <PerfectScrollbar class="h-full">
                  <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'win_win_reports'"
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
                          Member
                        </th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
                          Leader/facilitator</th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                          Type of Review
                        </th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                          Client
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
                        <Status :status="row.status" />
                      </td>
                      <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                        <p class="whitespace-nowrap flex" v-if="row.schedule">
                          {{ useDateFormatter().formatDate(row.schedule.start_date) }} @
                          <TimeSchedule :time="row.schedule" class="ml-1" />
                        </p>
                      </td>
                      <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                        <WinWinParticipants :winWin="row" :participantId="row.user_id" />
                      </td>
                      <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                        <WinWinParticipants :winWin="row" :participantId="row.facilitator_id" />
                      </td>
                      <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                        {{ row.review_type }}
                      </td>
                      <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                        <ClientName :winWin="row" />
                      </td>
                      <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                        {{ sessionDurationCalculation(row.average_session_duration) }}
                      </td>
                      <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                        <Action :winWinReport="row" @removed="reload" />
                      </td>
                    </template>
                  </Table>
                  <div v-else class="grow mb-20 flex flex-col justify-center items-center">
                    <p class="text-center text-lg font-semibold dark:text-black-400">No WIN:WINs available.</p>
                  </div>
                </PerfectScrollbar>
              </div>

            </div>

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
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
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
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import Filters from './components/Filters/index.vue'
import Overview from './components/Overview/index.vue'
import WinWinParticipants from '@/views/Organization/children/WinWinReports/children/List/components/WinWinParticipants/index.vue'
import ClientName from '@/views/Organization/children/WinWinReports/children/List/components/ClientName.vue'
import Action from '@/views/Organization/children/WinWinReports/children/List/components/Action.vue'
import Charts from './components/Charts/index.vue'
import TeamMembers from './components/TeamMembers/index.vue'

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const isLoading = ref(false)

// const route = useRoute();
// const router = useRouter();

const query = ref({
  user_status: 'all',
  search: null,
  auth_role: null,
  order_by: null,
  user_ids: null,
  leadership_coach_ids: null,
  facilitator_ids: null,
  client_ids: null,
  department_ids: null,
  statuses: null,
  review_types: null,
  order_direction: 'ASC',

  review_date_range: {
    from: null,
    to: null,
  },

  eager_loads: [
    'schedule',
    'user.profile',
    'facilitator.profile',
    'winWinReportClient',
    'winWinReportClient.organization',
    'latestSession',
    'tsdFeedback',
    'averageDuration',
  ],
})

const resultView = ref('team-members')

const roleFilter = computed(() => [
  { label: 'All', value: null },
  { label: 'Facilitator', value: 'facilitator' },
  { label: 'Member', value: 'member' },
  { label: 'Observer', value: 'observer' }
])
const sortFilter = computed(() => [
  { label: 'Sort By Field', value: null },
  { label: 'Status', value: 'status' },
  { label: 'Date', value: 'date' },
  { label: 'Team Member', value: 'member' },
  { label: 'Type', value: 'review_type' },
  { label: 'Leader/Facilitator', value: 'facilitator' },
  { label: 'Client', value: 'client' }
])

const winWinStatistic = computed(() => winWinReportStore().statisticNumbers)
const winWinChart = computed(() => winWinReportStore().statisticCharts)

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

  let review_date_range = {
    "from": fromDate,
    "to": toDate
  };

  return review_date_range
})

// prev ranges
const getPrevWeekFrom = computed(() => format(subWeeks(startOfWeek(winWinReportStore().currentDate, { weekStartsOn: 0 }), 1), 'yyyy-MM-dd'));
const getPrevWeekTo = computed(() => format(subWeeks(endOfWeek(winWinReportStore().currentDate, { weekStartsOn: 0 }), 1), 'yyyy-MM-dd'));
const getPrevMonthFrom = computed(() => format(subMonths(winWinReportStore().currentMonth, 1), "yyyy-MM-01"))

const getPrevMonthTo = computed(() => {
  const endOfMonth = winWinReportStore().endOfMonth;
  const lastDayOfPrevMonth = new Date(endOfMonth.getFullYear(), endOfMonth.getMonth(), 0);
  const formattedDate = format(lastDayOfPrevMonth, "yyyy-MM-dd");
  return formattedDate;
});

//get prev quarters
const getPrevQtrFrom = computed(() => format(subQuarters(startOfQuarter(winWinReportStore().startOfQuarter), 1), 'yyyy-MM-dd'));
const getPrevQtrTo = computed(() => format(subQuarters(endOfQuarter(winWinReportStore().endOfQuarter), 1), 'yyyy-MM-dd'));

const getPrevYearFrom = computed(() => format(subYears(startOfYear(winWinReportStore().currentDate), 1), 'yyyy-MM-dd'));
const getPrevYearTo = computed(() => format(subYears(endOfYear(winWinReportStore().currentDate), 1), 'yyyy-MM-dd'));

const activeView = computed(() => winWinReportStore().filterView)
const view = ref('all-time')
const defaultTime = computed(() => {
  if (activeView.value != 'all-time') {
    return {
      review_date_range: query.value.review_date_range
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
  winWinReportStore().merge(data.data)
}

// fetch numbers
function fetchWinWinStatisticNumbers() {
  isLoading.value = true

  let computedNumbers: any = {
    user_status: query.value.user_status,
    user_ids: query.value.user_ids,
    client_ids: query.value.client_ids,
    leadership_coach_ids: query.value.leadership_coach_ids,
    facilitator_ids: query.value.facilitator_ids,
    department_ids: query.value.department_ids,
    statuses: query.value.statuses,
    review_types: query.value.review_types,

    // review_date_range: query.value.review_date_range
  }

  if (view.value !== 'all-time') {
    computedNumbers.review_date_range = query.value.review_date_range
  }

  winWinReportStore().fetchWinWinStatisticNumbers(computedNumbers).then(() => {
    isLoading.value = false
  })
}

// fetch previous numbers
function fetchPrevStatisticNumbers() {
  isLoading.value = true

  let computedNumbers = {
    user_status: query.value.user_status,
    user_ids: query.value.user_ids,
    client_ids: query.value.client_ids,
    leadership_coach_ids: query.value.leadership_coach_ids,
    facilitator_ids: query.value.facilitator_ids,
    department_ids: query.value.department_ids,
    statuses: query.value.statuses,
    review_types: query.value.review_types,

    review_date_range: JSON.stringify(prevRange.value)
  }

  winWinReportStore().fetchPreviousWinWinStatisticNumbers(computedNumbers).then(() => {
    isLoading.value = false
  })
}


function fetchStatisticCharts() {
  isLoading.value = true

  let computedNumbers = {
    user_status: query.value.user_status,
    user_ids: query.value.user_ids,
    client_ids: query.value.client_ids,
    leadership_coach_ids: query.value.leadership_coach_ids,
    facilitator_ids: query.value.facilitator_ids,
    department_ids: query.value.department_ids,
    statuses: query.value.statuses,
    review_types: query.value.review_types,

    ...defaultTime.value
  }

  winWinReportStore().fetchWinWinStatisticCharts(computedNumbers).then(() => {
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

  fetchWinWinStatisticNumbers()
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

function viewForMemberStatus(data: any) {
  query.value.user_status = data
}

function reload() {
  table.value?.fetch()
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
.left-panel {
  position: absolute;
  height: 100%;
  left: 0px;
  transition: 200ms ease all;
}

.right-panel {
  position: absolute;
  height: 100%;
  right: 0px;
  transition: 200ms ease all;
}
</style>