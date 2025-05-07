<template>
  <div class="h-full">
    <div class="p-3 page-report">
      <div class="flex items-center mb-4 relative z-2">
        <h5 class="page-title mr-3 flex mt-1  dark:text-white">
          1:1 Meetings Overview
        </h5>
      </div>
      <div class="relative z-2">
        <Filters :query="query" :activeView="activeView" @viewForChart="viewForChart"
          @view-for-member-status="viewForMemberStatus" />
      </div>
      <div>
        <!-- @vue-ignore -->
        <Overview :activeView="activeView" :statistics="oneOnOneStatistic" :isLoading="isLoading" />
      </div>

      <div class="chart">
        <!-- @vue-ignore -->
        <Charts :height="400" :statistics="oneOnOneStatistic" :chartData="oneOnOneChart" :query="query"
          :dateView="view" />
      </div>


      <div class="mb-5">
        <div class="content">
          <div class="line-nav flex border-b dark:border-b-gray-600">
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="resultView == 'team-members' ? 'active text-primary border-b-2 border-primary dark:text-white dark:border-white' : 'text-gray-500'"
              @click="resultView = 'team-members'">Team Members</div>
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="resultView == 'meeting-rooms' ? 'active text-primary border-b-2 border-primary dark:text-white dark:border-white' : 'text-gray-500'"
              @click="resultView = 'meeting-rooms'">Meeting Rooms</div>
          </div>

          <div class="pt-5">
            <div class="pt-0" v-if="resultView == 'team-members'">
              <!-- @vue-ignore -->
              <TeamMembers :status-query="query.user_status" :users-query="query.user_ids" :activeView="activeView"
                @member-status="viewForMemberStatus" />
            </div>

            <div class="pt-0" v-if="resultView == 'meeting-rooms'">
              <div class="flex mb-2 items-center mb-3">
                <h6 class="font-regular dark:text-black-400">Meeting Rooms</h6>
                <div class="relative flex ml-2">
                  <Input v-model="query.search"
                    class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
                    placeholder="Search 1:1 or Name" :debounce="500" style="width: 240px" />
                  <div class="absolute inset-y-0 right-2 flex items-center">
                    <Fa :icon="['fal', 'search']" class="text-gray-600 dark:text-black-400" />
                  </div>
                </div>

                <div class="ml-auto flex items-center">
                  <!-- @vue-ignore -->
                  <ButtonGroup v-model="query.role" :options="roleFilter" size="sm" class="mr-3" />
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


              <!-- special cases for tables with side panel -->
              <div class="left-panel w-full px-7" v-if="!isShowRightPanel">
                <PerfectScrollbar class="h-full">
                  <Table ref="table" :query="query" :ajaxUrl="'one_on_ones'" identifierField="one_on_one_id"
                    @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded" :tableClass="'reports-table'"
                    id="printableTable">
                    <template v-slot:header>
                      <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                          Room Name
                        </th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                          Client Name
                        </th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                          Member
                        </th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
                          Leader
                        </th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Frequency</th>

                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                          Time Slot
                        </th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                          Times Conducted
                        </th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                          Average Time Display
                        </th>
                        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                          Meeting Logs
                        </th>
                      </tr>
                    </template>

                    <template v-slot:body="row">
                      <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                        :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                        <div class="text-primary dark:text-white">{{ row.name }}</div>
                      </td>
                      <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700"
                        :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                        <ClientName :oneOnOne="row" />
                      </td>
                      <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                        :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                        <OneOnOneParticipants :oneOnOne="row" :role="'member'" />
                      </td>
                      <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                        :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                        <OneOnOneParticipants :oneOnOne="row" :role="'leader'" />
                      </td>
                      <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                        :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                        <Frequency isDefaultWeekly :oneOnOne="row" />
                      </td>
                      <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                        :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                        <p class="whitespace-nowrap" v-if="row.schedule">
                          <TimeSchedule :time="row.schedule" class="ml-1" />
                        </p>
                      </td>
                      <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                        :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                        <p v-if="row.completed_one_on_one_sessions_count">
                          {{ row.completed_one_on_one_sessions_count }} time{{
                            row.completed_one_on_one_sessions_count > 1 ? "s" : ""
                          }}
                        </p>
                      </td>

                      <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                        :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                        {{ sessionDurationCalculation(row.average_session_duration) }} </td>

                      <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                        :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                        <button @click="toggleView(row)"
                          class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
                          View
                          <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
                        </button>
                      </td>

                    </template>
                  </Table>
                </PerfectScrollbar>
              </div>


              <PerfectScrollbar class="left-panel pl-7" id="#left-panel" :style="`width: ${mainContentWidth + 'px'}`"
                v-else>

                <Table ref="table" :query="query" :ajaxUrl="'one_on_ones'" identifierField="one_on_one_id"
                  @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded" :tableClass="'reports-table'"
                  id="printableTable">
                  <template v-slot:header>
                    <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
                      <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                        Room Name
                      </th>
                      <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                        Client Name
                      </th>
                      <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                        Member
                      </th>
                      <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
                        Leader
                      </th>
                      <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Frequency</th>

                      <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                        Time Slot
                      </th>
                      <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                        Times Conducted
                      </th>
                      <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                        Average Time Display
                      </th>
                      <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                        Meeting Logs
                      </th>
                    </tr>
                  </template>

                  <template v-slot:body="row">
                    <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                      :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                      <div class="text-primary dark:text-white">{{ row.name }}</div>
                    </td>
                    <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700"
                      :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                      <ClientName :oneOnOne="row" />
                    </td>
                    <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                      :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                      <OneOnOneParticipants :oneOnOne="row" :role="'member'" />
                    </td>
                    <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                      :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                      <OneOnOneParticipants :oneOnOne="row" :role="'leader'" />
                    </td>
                    <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                      :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                      <Frequency isDefaultWeekly :oneOnOne="row" />
                    </td>
                    <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                      :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                      <p class="whitespace-nowrap" v-if="row.schedule">
                        <TimeSchedule :time="row.schedule" class="ml-1" />
                      </p>
                    </td>
                    <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                      :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                      <p v-if="row.completed_one_on_one_sessions_count">
                        {{ row.completed_one_on_one_sessions_count }} time{{
                          row.completed_one_on_one_sessions_count > 1 ? "s" : ""
                        }}
                      </p>
                    </td>

                    <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                      :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                      {{ sessionDurationCalculation(row.average_session_duration) }} </td>

                    <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                      :class="row.one_on_one_id == route?.params?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                      <button @click="toggleView(row)"
                        class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
                        View
                        <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
                      </button>
                    </td>

                  </template>
                </Table>
              </PerfectScrollbar>


              <PerfectScrollbar class="right-panel bg-white dark:bg-black-900" :class="{ 'border border-t mr-7 dark:border-gray-600 dark:border-t-gray-600': isShowRightPanel }"
                :style="`left: ${isShowRightPanel ? mainContentWidth + 'px' : '100%'};`">
                <div class="px-4 py-3">
                  <div class="flex header">
                    <div class="ml-auto mb-2">

                      <router-link class="text-primary mr-4" v-if="currentOneOnOne"
                        :to="{ name: 'one_on_one.main', params: { one_on_one_id: currentOneOnOne.one_on_one_id } }"
                        v-tippy="'Go To Room'">
                        <Fa class="text-primary" :icon="['fal', 'arrow-up-right-from-square0']" />
                      </router-link>

                      <button @click="closeRightPanel" class="btn" v-tippy="'Close'">
                        <Fa :icon="['fal', 'times']" class=" cursor-pointer dark:text-black-400" />
                      </button>
                    </div>
                  </div>
                  <router-view :oneOnOne="currentOneOnOne" />
                </div>
              </PerfectScrollbar>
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
import { useRoute, useRouter } from 'vue-router';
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


// store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import Filters from './components/Filters/index.vue'
import Overview from './components/Overview/index.vue'
import OneOnOneParticipants from '@/views/Organization/children/OneOnOnes/children/List/components/OneOnOneParticipants/index.vue'
import Frequency from '@/views/Organization/children/OneOnOnes/children/List/components/Frequency.vue'
import ClientName from '@/views/Organization/children/OneOnOnes/children/List/components/ClientName.vue'
import Charts from './components/Charts/index.vue'
import TeamMembers from './components/TeamMembers/index.vue'

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const isLoading = ref(false)

const isOrigSizeSet = ref(false);
const isShowRightPanel = ref(false)
const mainContentWidth = ref(0)
const currentOneOnOne = ref()

const route = useRoute();
const router = useRouter();

const query = ref({
  user_status: 'all',
  search: null,
  order_by: null,
  user_ids: null,
  leadership_coach_ids: null,
  client_ids: null,
  department_ids: null,
  frequencies: null,
  statuses: null,
  role: null,

  session_date_range: {
    from: null,
    to: null,
  },

  order_direction: 'ASC',
  eager_loads: [
    'oneOnOneUsers',
    'oneOnOneUsers.user',
    'oneOnOneUsers.user.profile',
    'oneOnOneUsers.user.organizations',
    'oneOnOneClient',
    'schedule',
    'oneOnOneClient.organization',
    'latestSession',
    'averageDuration',
  ],
  eager_load_counts: ["completedOneOnOneSessions"],
})

const resultView = ref('team-members')

const roleFilter = computed(() => [
  { label: 'All', value: null },
  { label: 'Leader', value: 'leader' },
  { label: 'Member', value: 'member' },
  { label: 'Observer', value: 'observer' }
])
const sortFilter = computed(() => [
  { label: 'Sort By Field', value: null },
  { label: 'Name', value: 'name' },
  { label: 'Client', value: 'client' }
])

const oneOnOneStatistic = computed(() => oneOnOneStore().statisticNumbers)
const oneOnOneChart = computed(() => oneOnOneStore().statisticCharts)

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
const getPrevWeekFrom = computed(() => format(subWeeks(startOfWeek(oneOnOneStore().currentDate, { weekStartsOn: 0 }), 1), 'yyyy-MM-dd'));
const getPrevWeekTo = computed(() => format(subWeeks(endOfWeek(oneOnOneStore().currentDate, { weekStartsOn: 0 }), 1), 'yyyy-MM-dd'));
const getPrevMonthFrom = computed(() => format(subMonths(oneOnOneStore().currentMonth, 1), "yyyy-MM-01"))

const getPrevMonthTo = computed(() => {
  const endOfMonth = oneOnOneStore().endOfMonth;
  const lastDayOfPrevMonth = new Date(endOfMonth.getFullYear(), endOfMonth.getMonth(), 0);
  const formattedDate = format(lastDayOfPrevMonth, "yyyy-MM-dd");
  return formattedDate;
});

//get prev quarters
const getPrevQtrFrom = computed(() => format(subQuarters(startOfQuarter(oneOnOneStore().startOfQuarter), 1), 'yyyy-MM-dd'));
const getPrevQtrTo = computed(() => format(subQuarters(endOfQuarter(oneOnOneStore().endOfQuarter), 1), 'yyyy-MM-dd'));

const getPrevYearFrom = computed(() => format(subYears(startOfYear(oneOnOneStore().currentDate), 1), 'yyyy-MM-dd'));
const getPrevYearTo = computed(() => format(subYears(endOfYear(oneOnOneStore().currentDate), 1), 'yyyy-MM-dd'));

const activeView = computed(() => oneOnOneStore().filterView)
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
  oneOnOneStore().merge(data.data)
}

// fetch numbers
function fetchOneOnOneStatisticNumbers() {
  isLoading.value = true

  let computedNumbers: any = {
    user_status: query.value.user_status,
    user_ids: query.value.user_ids,
    client_ids: query.value.client_ids,
    leadership_coach_ids: query.value.leadership_coach_ids,
    department_ids: query.value.department_ids,
    frequencies: query.value.frequencies,
    statuses: query.value.statuses,

    // session_date_range: query.value.session_date_range
  }

  if (view.value !== 'all-time') {
    computedNumbers.session_date_range = query.value.session_date_range
  }

  oneOnOneStore().fetchOneOnOneStatisticNumbers(computedNumbers).then(() => {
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
    department_ids: query.value.department_ids,
    frequencies: query.value.frequencies,
    statuses: query.value.statuses,

    session_date_range: JSON.stringify(prevRange.value)
  }

  oneOnOneStore().fetchPreviousOneOnOneStatisticNumbers(computedNumbers).then(() => {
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
    department_ids: query.value.department_ids,
    frequencies: query.value.frequencies,
    statuses: query.value.statuses,

    ...defaultTime.value
  }

  oneOnOneStore().fetchOneOnOneStatisticCharts(computedNumbers).then(() => {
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

  fetchOneOnOneStatisticNumbers()
  if (activeView.value != 'all-time') {
    fetchPrevStatisticNumbers()
    fetchStatisticCharts()
  }
}


function setInitialRightPanelWidth() {
  const element = document.querySelector<HTMLElement>('.left-panel');
  if (element) {
    mainContentWidth.value = element.offsetWidth / 2;
    isOrigSizeSet.value = true
  }
};


function toggleView(data: any) {
  currentOneOnOne.value = data
  isShowRightPanel.value = true
  if (!isOrigSizeSet.value) {
    setInitialRightPanelWidth()
  }

  setTimeout(() => {
    router.push({ name: 'reporting.one_on_one.logs', params: { one_on_one_id: data.one_on_one_id }, query: route.query });
  }, 200);

}

function closeRightPanel() {
  isShowRightPanel.value = false;
  currentOneOnOne.value = null;
  setTimeout(() => {
    router.push({ name: 'reporting.one_on_one', query: route.query });
  }, 200);
}

function viewForChart(data: any) {
  view.value = data
}

function viewForMemberStatus(data: any) {
  query.value.user_status = data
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

watch(
  query,
  () => {
    // listens and close drawer expansion
    closeRightPanel()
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