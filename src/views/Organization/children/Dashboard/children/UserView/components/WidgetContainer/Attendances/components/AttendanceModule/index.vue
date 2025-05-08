<template>
  <div>
    <div class="flex items-center mb-4">
      <div class="ml-auto">
        <div class="hidden lg:inline xl:hidden 2xl:inline">
          <ButtonGroup v-model="view" :options="dateOptions" size="sm" />
        </div>
        <div class="hidden lg:hidden xl:inline 2xl:hidden">
          <PopoverDateFilter :referenceProps="{ class: 'grow flex-col flex' }" :view="view" :date-options="dateOptions"
            @selected-view="setView">
            <Button class="rounded-md py-[0.4rem] dark:!bg-black-600" color="light" size="xs" v-tippy="'Date filters'">
              <span class="cursor-pointer text-[12px]">
                <Fa :icon="['fal', 'calendar-pen']" class="fa-lg cursor-pointer mr-1" /> <span
                  class="text-[12px]">Filters</span>
              </span>
            </Button>
          </PopoverDateFilter>
        </div>

      </div>
    </div>
    <div class="p-3" v-if="isLoading">
      <LoaderPlaceholder />
    </div>
    <div v-else>
      <div class="border bg-white w-full rounded mb-3 shadow-md dark:border-gray-600 dark:bg-black-900" v-if="visibility">

        <div class="flex py-4 px-3 items-center">
          <Button class="rounded-md py-[0.4rem] dark:!bg-black-600 dark:text-white" color="light" size="xs" @click="viewDefault" v-tippy="'Back'">
            <span class="cursor-pointer text-[12px]">
              <Fa :icon="['fal', 'arrow-left']" class="fa-lg cursor-pointer mr-1" /> <span
                class="text-[12px] hidden lg:inline xl:hidden 2xl:inline">Back</span>
            </span></Button>

          <div class="relative flex ml-auto">
            <!-- @vue-ignore -->
            <Input v-model="query.search"
              class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
              placeholder="Quick Search" :debounce="500" style="width: 200px" />
            <div class="absolute inset-y-0 right-2 flex items-center">
              <Fa :icon="['fal', 'search']" class="text-gray-600" />
            </div>
          </div>
        </div>

        <div class="p-3 pt-0">
          <PerfectScrollbar class=" w-full h-full">
            <Table ref="table" :query="query" :ajaxUrl="ajaxUrl" :identifierField="identifierField"
              @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
              <template v-slot:header>
                <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
                  <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base w-[50px] dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.WinWinReport == moduleType">
                    Action
                  </th>
                  <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base w-[50px] dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.Huddle == moduleType">
                    Huddle Name
                  </th>
                  <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.OneOnOne == moduleType">
                    Room Name
                  </th>
                  <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.Retrospective == moduleType" style="width: 450px">
                    Board Name
                  </th>
                  <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.WinWinReport == moduleType" style="width: 450px">
                    Type of Review
                  </th>

                  <!-- for retro -->
                  <th class="px-1 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.Retrospective == moduleType">
                    Facilitator
                  </th>


                  <!-- for winwin -->
                  <th class="px-1 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.WinWinReport == moduleType">
                    Leader
                  </th>

                  <!-- any except huddle -->
                  <th class="px-1 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.Huddle !== moduleType && Model.WinWinReport !== moduleType && Model.Retrospective !== moduleType">
                    Conducted
                  </th>

                  <th class="px-1 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.Huddle !== moduleType && Model.WinWinReport !== moduleType && Model.Retrospective !== moduleType">
                    Missed
                  </th>

                  <!-- for huddle -->
                  <th class="px-1 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.Huddle == moduleType">
                    Present
                  </th>

                  <th class="px-1 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                    v-if="Model.Huddle == moduleType">
                    Absent
                  </th>

                  <!-- any -->
                  <th class="px-1 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-600 dark:border-b-gray-600"
                    v-if="Model.WinWinReport == moduleType || Model.Retrospective == moduleType">
                    Status
                  </th>

                  <!-- any -->
                  <th class="px-1 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-600 dark:border-b-gray-600"
                    v-if="Model.WinWinReport !== moduleType && Model.Retrospective !== moduleType">
                    Completion Rate
                  </th>
                </tr>
              </template>

              <template v-slot:body="row">


                <!-- for winwin -->

                <td class="border-r border-b text-base py-2 px-1 dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.WinWinReport == moduleType">
                  <router-link
                    :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: row.win_win_report_id } }"
                    target="_blank" class="whitespace-nowrap border px-3 py-1 rounded text-primary bg-white dark:border-gray-600 dark:bg-black-600 dark:text-white">
                    View
                    <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
                  </router-link>
                </td>

                <td class="border-r border-b text-base py-2 px-4 dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.WinWinReport == moduleType">
                  {{ row?.review_type }}
                </td>
                <td class="border-r border-b text-base py-2 px-4 dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.WinWinReport == moduleType">
                  <WinWinParticipants :winWin="row" :participantId="row.facilitator_id" />
                </td>

                <!-- for huddle -->
                <td class="border-r border-b text-base py-2 px-4 dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.Huddle == moduleType">
                  <router-link :to="{ name: 'huddle', params: { huddle_id: row.huddle_id } }" target="_blank">
                    <p class="text-primary dark:text-white">{{ row.name }}</p>
                  </router-link>
                </td>

                <!-- for retro -->
                <td class="border-r border-b text-base py-2 dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.Retrospective == moduleType"
                  style="width: 450px">
                  <router-link :to="{ name: 'retrospective', params: { retrospective_id: row.retrospective_id } }"
                    target="_blank">
                    <div class="flex items-center">
                      <img :src="retroImage(row)" class="retro-format-image hidden lg:inline xl:hidden 2xl:inline ml-2" />
                      <div class="ml-2 mr-auto">
                        <p class="mb-0 text-primary dark:text-white">{{ row.name }}</p>
                        <p v-if="row.retrospective_format" class="mb-0 text-gray-500 dark:text-black-400">
                          {{ row.retrospective_format.name }}
                        </p>
                      </div>
                    </div>
                  </router-link>
                </td>

                <td class="border-r border-b text-base py-2 px-1 text-center dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.Retrospective == moduleType">
                  <MemberListView :members="row.retrospective_facilitators" :moduleType="'retrospective'" />
                </td>

                <!-- for 1:1 -->
                <td class="border-r border-b text-base py-2 px-4 dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.OneOnOne == moduleType">
                  <router-link class="text-primary dark:text-white"
                    :to="{ name: 'one_on_one.main', params: { one_on_one_id: row.one_on_one_id } }" target="_blank">
                    {{ row.name }}
                  </router-link>
                </td>

                <td class="border-r border-b text-base py-2 px-1 text-center dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.Huddle == moduleType">
                  {{ row.present_attendances_count }}
                </td>

                <td class="border-r border-b text-base py-2 px-1 text-center dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.Huddle == moduleType">
                  {{ row.absent_attendances_count }}
                </td>

                <td class="border-r border-b text-base py-2 px-1 text-center dark:border-r-gray-600 dark:border-b-gray-600"
                  v-if="Model.Huddle !== moduleType && Model.WinWinReport !== moduleType && Model.Retrospective !== moduleType">
                  {{ row.completed_one_on_one_sessions_count }}
                </td>


                <td class="border-r border-b text-base py-2 px-1 text-center dark:border-r-gray-600 dark:border-b-gray-600"
                  v-if="Model.Huddle !== moduleType && Model.WinWinReport !== moduleType && Model.Retrospective !== moduleType">
                  {{ row.missed_one_on_one_sessions_count }}
                </td>

                <td class="border-r border-b text-base py-2 px-1 text-center dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.WinWinReport == moduleType">
                  <Status :status="row.status" />
                </td>

                <td class="border-b text-base py-2 px-1 text-center dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.Retrospective == moduleType">
                  <StatusRetro :retrospective="row" :schedule="row.schedule" />
                </td>


                <td class="border-b text-base py-2 px-1 text-center dark:border-r-gray-600 dark:border-b-gray-600" v-if="Model.OneOnOne == moduleType">
                  <OneOnOneAttendance :module="row" />
                </td>

                <td class="border-b text-base py-2 px-1 text-center dark:border-b-gray-600" v-if="Model.Huddle == moduleType">
                  <Attendance :huddle="row" />
                </td>
              </template>

            </Table>
          </PerfectScrollbar>
        </div>
      </div>
      <div v-else>
        <Details :current_member="current_member" :module-type="'huddle'" :label="'Huddles'" :statistic="huddleStat"
          @view="viewAll" />
        <Details :current_member="current_member" :module-type="'one_on_one'" :label="'1:1 Meetings'"
          :statistic="oneOnOneStat" @view="viewAll" />
        <Details :current_member="current_member" :module-type="'win_win_report'" :label="'WIN:WIN Agreements'"
          :statistic="winWinStat" @view="viewAll" />
        <Details :current_member="current_member" :module-type="'retrospective'" :label="'Retrospectives'"
          :statistic="retroStat" @view="viewAll" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm depdendencies
import { ref, computed, type PropType, watch } from 'vue'
import { Button } from 'flowbite-vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import {
  format,
  startOfWeek,
  endOfWeek,
  startOfQuarter,
  endOfQuarter,
  startOfMonth,
  endOfMonth,
} from 'date-fns'
// enums
import Model from '@/enum/modules/Model';

// types
import type { User } from '@/types/User/User'


// store
import { huddleStore } from '@/stores/huddle/huddle'
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';
import { retrospectiveStore } from '@/stores/retrospective/retrospective';
import { scheduleStore } from '@/stores/schedule/schedule';
import { authStore } from '@/stores/auth';

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'

// relative components
import Details from './components/Details.vue'
import Table from './components/Table.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import PopoverDateFilter from './components/PopoverFilter.vue'

// winwin relative
import WinWinParticipants from '@/views/Organization/children/WinWinReports/children/List/components/WinWinParticipants/index.vue'

// huddle relative
import Attendance from '@/views/Organization/children/Huddles/children/List/components/Attendance.vue'

// retro relative
import StatusRetro from '@/views/Organization/children/Retrospectives/children/List/components/Status.vue'

// oneOnOne relative
import OneOnOneAttendance from './components/Attendance.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  },
  attendances: {
    type: Array,
    required: true
  },
  isLoading: {
    type: Boolean
  }
})

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const emits = defineEmits(['view'])
const huddleQuery = ref({
  search: null,
  order_direction: 'ASC',
  user_id: authStore()?.user?.user_id,
  eager_load_counts: [
    'presentAttendances',
    'absentAttendances',
    'vacationLeaveAttendances',
    'sickLeaveAttendances',
  ],
})

const oneOnOneQuery = ref({
  search: null,
  order_direction: 'ASC',
  user_id: authStore()?.user?.user_id,
  eager_load_counts: [
    'completedOneOnOneSessions',
    'missedOneOnOneSessions',
  ],
})

const retroQuery = ref({
  search: null,
  order_direction: 'ASC',
  user_id: authStore()?.user?.user_id,
  eager_loads: [
    'retrospectiveFormat',
    'retrospectiveFacilitators',
    'retrospectiveFacilitators.user',
    'retrospectiveFacilitators.user.profile',
    'authRetrospectiveUser',
    'schedule',
    'latestSession',
  ],
  eager_load_counts: ['retrospectiveUsers']
})

const winWinQuery = ref({
  search: null,
  order_direction: 'ASC',
  user_id: authStore()?.user?.user_id,
  eager_loads: [
    'user.profile',
    'facilitator.profile',
  ]
})

const view = ref('all-time')
const moduleType = ref('huddle')
const visibility = ref(false)
const huddleStat = computed(() => props.attendances.filter((attendance: any) => attendance?.session_name === Model.Huddle))
const oneOnOneStat = computed(() => props.attendances.filter((attendance: any) => attendance?.session_name === Model.OneOnOne))
const winWinStat = computed(() => props.attendances.filter((attendance: any) => attendance?.session_name === Model.WinWinReport))
const retroStat = computed(() => props.attendances.filter((attendance: any) => attendance?.session_name === Model.Retrospective))

const dateOptions = [
  { label: 'All Time', value: 'all-time' },
  { label: 'Today', value: 'today' },
  { label: 'This Week', value: 'week' },
  { label: 'This Month', value: 'month' },
  { label: 'This Quarter', value: 'quarter' },
]

const query = computed(() => {
  if (Model.Huddle === moduleType.value) {
    return huddleQuery.value
  } else if (Model.OneOnOne === moduleType.value) {
    return oneOnOneQuery.value
  } else if (Model.WinWinReport === moduleType.value) {
    return winWinQuery.value
  } else if (Model.Retrospective === moduleType.value) {
    return retroQuery.value
  }
  return {}
})

const ajaxUrl = computed(() => {
  if (Model.Huddle === moduleType.value) {
    return 'huddles'
  } else if (Model.OneOnOne === moduleType.value) {
    return 'one_on_ones'
  } else if (Model.WinWinReport === moduleType.value) {
    return 'win_win_reports'
  } else if (Model.Retrospective === moduleType.value) {
    return 'retrospectives'
  }
  return
})

const identifierField = computed(() => {
  if (Model.Huddle === moduleType.value) {
    return 'huddle_id'
  } else if (Model.OneOnOne === moduleType.value) {
    return 'one_on_one_id'
  } else if (Model.WinWinReport === moduleType.value) {
    return 'win_win_report_id'
  } else if (Model.Retrospective === moduleType.value) {
    return 'retrospective_id'
  }
  return
})

function viewAll(isVisible: boolean, type: string) {
  visibility.value = isVisible
  moduleType.value = type
}

function viewDefault() {
  visibility.value = false
  // view.value = 'all-time'
}

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}


function mergeLoaded(data: any) {
  if (Model.Huddle === moduleType.value) {
    huddleStore().merge(data.data)
  } else if (Model.OneOnOne === moduleType.value) {
    oneOnOneStore().merge(data.data)
  } else if (Model.WinWinReport === moduleType.value) {
    winWinReportStore().merge(data.data)
  } else if (Model.Retrospective === moduleType.value) {
    retrospectiveStore().merge(data.data)
  }
}


function retroImage(retro: any) {
  return retro.retrospective_format?.img || '/images/placeholder-image.png'
}

function reloadTable() {
  table.value?.fetch()
}

function setView(selectedView: string) {
  view.value = selectedView
}

watch([
  () => view.value,
  () => moduleType.value,
], ([viewValue]) => {

  if (!visibility.value) {
    emits('view', viewValue)
  }

  let fromDate, toDate;

  switch (viewValue) {
    case 'today':
      fromDate = scheduleStore().currentDate
      toDate = scheduleStore().currentDate
      break;
    case 'week':
      fromDate = startOfWeek(scheduleStore().startOfWeek);
      toDate = endOfWeek(scheduleStore().endOfWeek);
      break;
    case 'month':
      fromDate = startOfMonth(scheduleStore().currentMonth);
      toDate = endOfMonth(scheduleStore().currentMonth);
      break;
    case 'quarter':
      fromDate = startOfQuarter(scheduleStore().startOfQuarter);
      toDate = endOfQuarter(scheduleStore().endOfQuarter);
      break;
    case 'all-time':
      // @ts-ignore
      if (query.value && query.value.session_date_range && moduleType.value !== Model.WinWinReport) {
        // @ts-ignore
        delete query.value.session_date_range;
      } else {
        // @ts-ignore
        delete query.value.review_date_range;
      }
      reloadTable()
      return;
    default:
      return;
  }

  if (viewValue && moduleType.value !== Model.WinWinReport) {
    // @ts-ignore
    query.value.session_date_range = JSON.stringify({
      "from": format(fromDate, 'yyyy-MM-dd'),
      "to": format(toDate, 'yyyy-MM-dd')
    })
  } else {
    // @ts-ignore
    query.value.review_date_range = JSON.stringify({
      "from": format(fromDate, 'yyyy-MM-dd'),
      "to": format(toDate, 'yyyy-MM-dd')
    })
  }
  reloadTable()
}, { deep: true, immediate: true });


</script>



<style lang="scss" scoped>
.retro-format-image {
  width: 40px;
  height: 40px;
  border-radius: 0.35rem;
  object-fit: cover;
}
</style>
