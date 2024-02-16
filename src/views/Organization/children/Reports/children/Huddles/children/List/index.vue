<template>
  <div class="h-full">
    <div class="p-3 page-report">
      <div class="flex items-center mb-4 relative z-2">
        <h5 class="page-title mr-3 flex mt-1">
          Huddles Overview
        </h5>
      </div>
      <div class="relative z-2">
        <Filters :query="query" />
      </div>

      <div class=" pt-0">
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

            <td class="border-r border-b text-base px-4 py-2">
              <router-link :to="{ name: 'huddle', params: { huddle_id: row.huddle_id } }">
                {{ row.team_name }}
              </router-link>
            </td>
            <td class="border-r border-b text-base">
              <GoalsProgressLine :label="'Objective/KR1'" :huddle="row"
                :teamOkrxBrainstorms="row.converted_team_okrxs.filter(i => i.type === 'okr')"
                :individualOkrxBrainstorms="row.converted_users_okrxs.filter(i => i.type == 'okr')" />
            </td>

            <td class="border-r border-b text-base ">
              <GoalsProgressLine :label="'XFactors'" :huddle="row"
                :teamOkrxBrainstorms="row.converted_team_okrxs.filter(i => i.type === 'xfactor')"
                :individualOkrxBrainstorms="row.converted_users_okrxs.filter(i => i.type == 'xfactor')" />
            </td>
            <td class="border-r border-b text-base">
              <AttendanceProgressLine :huddle="row" />
            </td>
            <td class="border-r border-b text-base ">
              <TaskPriorityCompletionProgressLine class="my-auto" :huddle="row" />
            </td>
            <td class="border-r border-b text-base  text-center">
              <div class="my-auto">
                {{ useReadable().makeHumanReadable(row.task_priorities_count) }} <span
                  class="text-gray-500">Task(s)</span>
              </div>
            </td>
            <td class="border-r border-b text-base text-center ">
              <HuddleCompletionProgressLine class="my-auto" :huddle="row" />
            </td>
            <td class="border-r border-b text-base text-center">

            </td>
            <td class="border-r border-b text-base ">

            </td>

          </template>
        </Table>
        <div v-else class="grow mb-20 flex flex-col justify-center items-center">
          <p class="text-center text-lg font-semibold">No Huddles available.</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import Filters from './components/Filters/index.vue'
import ProgressLine from './components/Rows/ProgressLine.vue'
import GoalsProgressLine from './components/Rows/GoalProgressLine/index.vue'
import AttendanceProgressLine from './components/Rows/AttendanceProgressLine.vue'
import TaskPriorityCompletionProgressLine from './components/Rows/TaskPriorityCompletionProgressLine.vue'
import HuddleCompletionProgressLine from './components/Rows/HuddleCompletionProgressLine.vue'

// store
import { huddleStore } from '@/stores/huddle/huddle'

//composables
import useReadable from '@/composables/utils/useReadable'

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)

const query = ref({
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

const route = useRoute()
const router = useRouter()

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  huddleStore().merge(data.data)
}

function getFrequencyDays(huddle: any) {
  var schedule = huddle.schedule

  return schedule?.frequency_days
}

function reload() {
  table.value?.fetch()
}




watch(
  query,
  () => {
    // set filter variables from $route.query
    // router.replace({ query: { ...query.value } })
  },
  { immediate: false }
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
</style>