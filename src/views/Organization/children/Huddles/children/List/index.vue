<template>
  <div class="p-3">
    <!-- <p class="font-semibold text-[20px]">Huddles</p>
    <p class="text-base text-gray-600 mb-5">
      Huddles are a great way to keep your team in sync. You can create a huddle for your team and
      invite your team.
    </p>
    <div class="flex mb-3">
      <div class="ml-auto flex border border-gray-500 rounded w-[300px]">
        <input class="w-full rounded p-2 text-sm" type="text" placeholder="Search" />
        <button class="w-auto flex justify-end items-center text-blue-500 p-2 hover:text-blue-400">
          <Fa :icon="['fal', 'fa-search']" />
        </button>
      </div>
    </div> -->
    <Table
      v-if="!noData"
      ref="jobPostTable"
      :query="query"
      :ajaxUrl="'huddles'"
      identifierField="huddle_id"
      @initialLoaded="handleWhenLoaded"
      @loaded="mergeLoaded"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Huddle Name
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Department
          </th>
          <th
            style="width: 280px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap"
          >
            Team
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Client</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Team Members
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Frequency
          </th>
          <th style="width: 110px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
            Time
          </th>
          <th style="width: 150px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
            Attendance
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
            Meeting
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          <router-link :to="{ name: 'huddle', params: { huddle_id: row.huddle_id } }">
            {{ row.name }}
          </router-link>
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          <p class="whitespace-nowrap" v-if="row.department">
            {{ row.department.name }}
          </p>
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          {{ row.team_name }}
        </td>
        <td class="border-r border-b text-base py-2 px-4"><ClientName :huddle="row" /></td>
        <td class="border-r border-b text-base py-2 px-4">
          <MemberListView :members="row.huddle_users" :moduleType="'huddle'" />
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
          <span class="text-xs text-gray-500">Not Available</span>
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">view</td>
      </template>
    </Table>
    <div v-else class="grow mb-20 flex flex-col justify-center items-center">
      <p class="text-center text-lg font-semibold">No Huddles available.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'
import Table from '@/components/atomic-design/molecules/Table.vue'
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'

// relative components
import ClientName from './components/ClientName.vue'
import DaysInput from './components/DaysInput/index.vue'

// store
import { huddleStore } from '@/stores/huddle/huddle'

const noData = ref(false)
const query = computed(() => {
  return {
    eager_loads: [
      'huddleUsers',
      'huddleUsers.user',
      'huddleUsers.user.profile',
      'department',
      'schedule',
      'huddleClient',
      'huddleClient.organization'
    ]
  }
})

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
</script>
