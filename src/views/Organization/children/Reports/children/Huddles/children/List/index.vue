<template>
  <div class="h-full">
    <div class="p-3 page-report">
      <div class="flex items-center relative z-2">
        <h5 class="page-title mr-3 flex mt-1">
          Huddles Overview
        </h5>
      </div>
      <div class="relative z-2">
        <Filters :query="query" @view-for-member-status="viewForMemberStatus" />
      </div>
      <PerfectScrollbar class="left-panel px-7 mt-[4.5rem]" id="#left-panel"
        :style="`width: ${isShowRightPanel ? mainContentWidth + 'px' : '100%'}`" :class="{ 'pr-3': isShowRightPanel }">
        <div class="pt-0">
          <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'huddles/reports'" identifierField="huddle_id"
            @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded" :tableClass="'reports-huddle-table'">
            <template v-slot:header>
              <tr class="bg-gray-50 text-center th:border-r">
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                  Team Name
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                  Objectives/KR1
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap">
                  XFactors
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Attendance</th>

                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                  Task Priority Completion
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                  Task Priorities
                </th>
                <th style="width: 110px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
                  Huddle Completion
                </th>
                <th style="width: 150px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
                  Review Score
                </th>
                <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
                  Reviewer
                </th>
                <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
                  Last Review
                </th>
              </tr>
            </template>
            <template v-slot:body="row">
              <td class="border-r border-b text-base px-4 py-2 w-[500px]" @click="toggleView(row)">
                <router-link :to="{ name: 'huddle', params: { huddle_id: row.huddle_id } }">
                  <span class="font-medium">{{ row.team_name }}</span>
                </router-link>
              </td>
              <td class="border-r border-b text-base" @click="toggleView(row)">
                <!-- @vue-ignore -->
                <GoalsProgressLine :label="'Objective/KR1'" :huddle="row"
                  :teamOkrxBrainstorms="row.converted_team_okrxs.filter(i => i.type === 'okr')"
                  :individualOkrxBrainstorms="row.converted_users_okrxs.filter(i => i.type == 'okr')"
                  :is-toggle-data="toggleData" :placement="'right'" />
              </td>

              <td class="border-r border-b text-base" @click="toggleView(row)">
                <!-- @vue-ignore -->
                <GoalsProgressLine :label="'XFactors'" :huddle="row"
                  :teamOkrxBrainstorms="row.converted_team_okrxs.filter(i => i.type === 'xfactor')"
                  :individualOkrxBrainstorms="row.converted_users_okrxs.filter(i => i.type == 'xfactor')"
                  :is-toggle-data="toggleData" :placement="'right'" />
              </td>
              <td class="border-r border-b text-base" @click="toggleView(row)">
                <AttendanceProgressLine :huddle="row" />
              </td>
              <td class="border-r border-b text-base" @click="toggleView(row)">
                <TaskPriorityCompletionProgressLine class="my-auto" :huddle="row" />
              </td>
              <td class="border-r border-b text-base text-center" @click="toggleView(row)">
                <div class="my-auto">
                  {{ useReadable().makeHumanReadable(row.task_priorities_count) }} <span
                    class="text-gray-500">Task(s)</span>
                </div>
              </td>
              <td class="border-r border-b text-base text-center" @click="toggleView(row)">
                <HuddleCompletionProgressLine class="my-auto" :huddle="row" />
              </td>
              <td class="border-r border-b text-base text-center">

              </td>
              <td class="border-r border-b text-base ">

              </td>

              <td class="border-r border-b text-base ">

              </td>
            </template>
          </Table>
          <div v-else class="grow mb-20 flex flex-col justify-center items-center">
            <p class="text-center text-lg font-semibold">No Huddles available.</p>
          </div>
        </div>
      </PerfectScrollbar>

      <PerfectScrollbar class="right-panel bg-white" :class="{ 'border border-t mr-7': isShowRightPanel }"
        :style="`left: ${isShowRightPanel ? mainContentWidth + 'px' : '100%'};`">
        <div class="px-4 py-3">
          <div class="flex header">
            <div class="ml-auto mb-2">

              <button @click="closeRightPanel" class="btn" v-tippy="'Close'">
                <Fa :icon="['fal', 'times']" class=" cursor-pointer" />
              </button>
            </div>
          </div>

          <!-- @vue-ignore -->
          <div v-if="huddleMembers?.length > 0">
            <div class="mb-2 font-bold text-medium text-center" v-if="currentHuddleData">{{ currentHuddleData.team_name
              }}
            </div>
            <Member v-for="member in huddleMembers" :key="member.huddle_user_id" :huddle="currentHuddleData"
              :huddleUser="member" />
          </div>

          <div v-if="isLoading">
            <div class="mx-auto p-4">
              <LoaderPlaceholder class="mb-5" />
              <LoaderPlaceholder />
            </div>
          </div>

          <div v-if="!isLoading && huddleMembers?.length == 0 && huddleObservers?.length == 0"
            class="p-3 text-center text-muted">
            No Members
          </div>

        </div>
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

// relative components
import Filters from './components/Filters/index.vue'
import GoalsProgressLine from './components/Rows/GoalProgressLine/index.vue'
import AttendanceProgressLine from './components/Rows/AttendanceProgressLine.vue'
import TaskPriorityCompletionProgressLine from './components/Rows/TaskPriorityCompletionProgressLine.vue'
import HuddleCompletionProgressLine from './components/Rows/HuddleCompletionProgressLine.vue'
import Member from './components/Rows/Member.vue'

// store
import { huddleStore } from '@/stores/huddle/huddle'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

//composables
import useReadable from '@/composables/utils/useReadable'

const currentHuddleData = ref()
const isOrigSizeSet = ref(false);
const isShowRightPanel = ref(false)
const mainContentWidth = ref(0)
const toggleData = ref(false)

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const isLoading = ref(false)
const members = ref<HuddleUser[] | null>(null)

const query = ref({
  user_ids: null,
  search: null,

  leadership_coach_ids: null,
  client_ids: null,
  department_ids: null,
  frequencies: null,
  statuses: null,

  session_date_range: {
    from: null,
    to: null,
  },

  role: null,
  order_by: null,
  order_direction: 'ASC',
  eager_loads: [
    'limitedHuddleUsers.user.profile',
    'department',
    'schedule',
    'huddleClient',
    'huddleClient.organization',
    'latestSession',
    'authHuddleUser',
  ],
  eager_load_counts: [
    'huddleUsers',
    'presentAttendances',
    'absentAttendances',
    'vacationLeaveAttendances',
    'sickLeaveAttendances',
  ],
})

const huddleMembers = computed(() => {
  if (members.value) {
    return members.value.filter(i => i.role != 'observer').sort((a: any, b: any) => a.sort - b.sort)
  }
  return
})

const huddleObservers = computed(() => {
  if (members.value) {
    return members.value.filter(i => i.role == 'observer').sort((a: any, b: any) => a.sort - b.sort)
  }
  return
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
    toggleData.value = false
  } else {
    currentHuddleData.value = data.data[0]
    toggleData.value = true
  }
}

function mergeLoaded(data: any) {
  huddleStore().merge(data.data)
}


function setInitialRightPanelWidth() {
  const element = document.querySelector<HTMLElement>('.left-panel');
  if (element) {
    mainContentWidth.value = element.offsetWidth / 1.8;
    isOrigSizeSet.value = true
  }
};

function fetchHuddleUserReports(huddle: any) {
  isLoading.value = true
  members.value = null
  huddleStore().fetchHuddleUserReports({ huddle_id: huddle?.huddle_id, eager_loads: ["user.profile"] }).then((data: any) => {
    members.value = data
    isLoading.value = false
  })
}


function toggleView(huddle: any) {
  isShowRightPanel.value = true
  if (!isOrigSizeSet.value) {
    setInitialRightPanelWidth()
  }

  //calling users from huddles on click
  fetchHuddleUserReports(huddle)
  currentHuddleData.value = huddle
  toggleData.value = true

}

function closeRightPanel() {
  isShowRightPanel.value = false;
  currentHuddleData.value = null;
  members.value = null;
  toggleData.value = true
}

watch(
  query,
  () => {
    // listens and close drawer expansion
    closeRightPanel()
  },
  { deep: true }
)
</script>

<style lang="scss" scoped>
.reports-huddle-table {
  .expand-btn {
    position: absolute;
    right: 0px;
    top: 50%;
    transform: translateY(-50%) translateX(50%);
    width: 20px;
    height: 20px;
    display: none;
  }

  &:hover {
    background: #ebebeb;

    .expand-btn {
      display: block;
    }
  }
}

.members-list {
  min-height: 50px;
  max-height: 250px;
}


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