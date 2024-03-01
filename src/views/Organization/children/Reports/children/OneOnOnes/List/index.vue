<template>
  <div class="h-full">
    <!-- <pre>prev month from:: {{ getPrevMonthFrom }}</pre>
    <pre>prev month to:: {{ getPrevMonthTo }}</pre>
    <br>
    <pre>prev week from:: {{ getPrevWeekFrom }}</pre>
    <pre>prev week to:: {{ getPrevWeekTo }}</pre>


    <pre>prev range::: {{ prevRange }}</pre> -->

    <div class="p-3 page-report">
      <div class="flex items-center mb-4 relative z-2">
        <h5 class="page-title mr-3 flex mt-1">
          1:1 Meetings Overview
        </h5>
      </div>
      <div class="relative z-2">
        <Filters :query="query" @view="setActiveView" />
      </div>
      <div>
        <!-- @vue-ignore -->
        <Overview :activeView="activeView" :statistics="oneOnOneStatistic" :isLoading="isLoading" />
      </div>

      <div class="pt-0">

        <div class="flex mb-2 items-center mb-3">
          <h6 class="font-regular">Meeting Rooms</h6>
          <div class="relative flex ml-2">
            <Input v-model="query.search"
              class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
              placeholder="Search 1:1 or Name" :debounce="500" style="width: 240px" />
            <div class="absolute inset-y-0 right-2 flex items-center">
              <Fa :icon="['fal', 'search']" class="text-gray-600" />
            </div>
          </div>

          <div class="ml-auto flex items-center">
            <ButtonGroup v-model="query.role" :options="roleFilter" size="sm" class="mr-3" />
            <Select @update:model-value="handleSort" :options="sortFilter" size="sm" hasAppended />
            <div class="input-group-append">
              <Button color="light" class="rounded-none rounded-r-md py-[0.45rem]" @click="switchOrder">
                {{ query.order_direction }}
              </Button>
            </div>
          </div>

        </div>






        <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'one_on_ones'" identifierField="one_on_one_id"
          @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded" :tableClass="'reports-huddle-table'">
          <template v-slot:header>
            <tr class="bg-gray-50 text-center th:border-r">
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                Room Name
              </th>
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                Member
              </th>
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap">
                Leader
              </th>
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Frequency</th>

              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                Time
              </th>
              <th class="px-4 py-2 text-gray-700 text-center font-bold text-base">
                Times Conducted
              </th>
            </tr>
          </template>
          <template v-slot:body="row">
            <td class="border-r border-b text-base py-2 px-4">
              <router-link class="text-primary"
                :to="{ name: 'one_on_one.main', params: { one_on_one_id: row.one_on_one_id } }">
                {{ row.name }}
              </router-link>
            </td>
            <td class="border-r border-b text-base py-2 px-4">
              <OneOnOneParticipants :oneOnOne="row" :role="'leader'" />
            </td>
            <td class="border-r border-b text-base py-2 px-4">
              <OneOnOneParticipants :oneOnOne="row" :role="'member'" />
            </td>
            <td class="border-r border-b text-base py-2 px-4">
              <Frequency isDefaultWeekly :oneOnOne="row" />
            </td>
            <td class="border-r border-b text-base text-center py-2 px-4">
              <p class="whitespace-nowrap" v-if="row.schedule">
                <TimeSchedule :time="row.schedule" class="ml-1" />
              </p>
            </td>
            <td class="border-r border-b text-base text-center py-2 px-4">
              <p v-if="row.completed_one_on_one_sessions_count">
                {{ row.completed_one_on_one_sessions_count }} time{{
                  row.completed_one_on_one_sessions_count > 1 ? "s" : ""
                }}
              </p>
            </td>
          </template>
        </Table>
        <div v-else class="grow mb-20 flex flex-col justify-center items-center">
          <p class="text-center text-lg font-semibold">No 1:1s available.</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, onMounted } from 'vue'
import { Button } from 'flowbite-vue'
import {
  format,
  endOfWeek,
  startOfWeek,
  subMonths,
  subWeeks,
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

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const activeView = ref('all-time')
const isLoading = ref(false)

const query = ref({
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
  ],
  eager_load_counts: ["completedOneOnOneSessions"],
})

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
  const formattedDate = format(lastDayOfPrevMonth, "yyyy-MMM-dd");
  return formattedDate;
});


function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  oneOnOneStore().merge(data.data)
}

function setActiveView(value: any) {
  activeView.value = value
}

// fetch numbers
function fetchOneOnOneStatisticNumbers() {
  isLoading.value = true

  let computedNumbers = {
    user_ids: query.value.user_ids,
    client_ids: query.value.client_ids,
    leadership_coach_ids: query.value.leadership_coach_ids,
    department_ids: query.value.department_ids,
    frequencies: query.value.frequencies,
    statuses: query.value.statuses,

    session_date_range: query.value.session_date_range
  }

  console.log("payload", query)

  oneOnOneStore().fetchOneOnOneStatisticNumbers(computedNumbers).then(() => {
    isLoading.value = false
  })
}

// fetch previous numbers
function fetchPrevStatisticNumbers() {
  isLoading.value = true

  let computedNumbers = {
    user_ids: query.value.user_ids,
    client_ids: query.value.client_ids,
    leadership_coach_ids: query.value.leadership_coach_ids,
    department_ids: query.value.department_ids,
    frequencies: query.value.frequencies,
    statuses: query.value.statuses,

    session_date_range: JSON.stringify(prevRange.value)
  }

  console.log("prev payload", computedNumbers)

  oneOnOneStore().fetchPreviousOneOnOneStatisticNumbers(computedNumbers).then(() => {
    isLoading.value = false
  })
}

function handleSort(sort: any) {
  query.value.order_by = sort
}

function switchOrder() {
  query.value.order_direction = query.value.order_direction == 'ASC' ? 'DESC' : 'ASC'
}

watch(
  query,
  () => {
    // listens query changes
    fetchOneOnOneStatisticNumbers()
    fetchPrevStatisticNumbers()
  },
  { deep: true }
)

onMounted(() => {
  fetchOneOnOneStatisticNumbers()
  fetchPrevStatisticNumbers()
})

</script>
