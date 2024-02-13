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
          @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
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

            <td class="border-r border-b text-base py-2 px-4">
              <router-link :to="{ name: 'huddle', params: { huddle_id: row.huddle_id } }">
                {{ row.team_name }}
              </router-link>
            </td>
            <td class="border-r border-b text-base py-2 px-4">
              <GoalsProgressLine label="'Objective/KR1'" :huddle="row" :teamOkrxBrainstorms="teamKeyResults"
                :individualOkrxBrainstorms="individualKeyResults" />
            </td>

            <!-- <td class="border-r border-b text-base py-2 px-4">
              {{ row.team_name }}
            </td>
            <td class="border-r border-b text-base py-2 px-4">
              <ClientName :huddle="row" />
            </td>
            <td class="border-r border-b text-base py-2 px-4">
              <Members :huddle="row" />
            </td>
            <td class="border-r border-b text-base py-2 px-4 text-center">
              <DaysInput :value="getFrequencyDays(row)" readOnly />
            </td>
            <td class="border-r border-b text-base text-center py-2 px-4">
              <p class="whitespace-nowrap" v-if="row.schedule">
                <TimeSchedule :time="row.schedule" class="ml-1" />
              </p>
            </td>
            <td class="border-r border-b text-base py-2 px-4 text-center">
              <Attendance :huddle="row" />
            </td>
            <td class="border-r border-b text-base py-2 px-4">
              <Action :huddle="row" @removed="reload" />
            </td> -->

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

// store
import { huddleStore } from '@/stores/huddle/huddle'

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)

const query = ref({
  search: null,
  role: null,
  order_by: null,
  client_id: null,
  department_id: null,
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


const taskPrioritiesCount = computed(() => props.huddle.task_priorities_count);

const teamKeyResults = computed(() => props.huddle.converted_team_okrxs.filter(i => i.type === 'okr'));

const individualKeyResults = computed(() => props.huddle.converted_users_okrxs
  .filter(i => i.type === 'okr')
  .map(i => i));

const teamXFactors = computed(() => props.huddle.converted_team_okrxs.filter(i => i.type === 'xfactor'));

const individualXFactors = computed(() => props.huddle.converted_users_okrxs
  .filter(i => i.type === 'xfactor')
  .map(i => i));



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
