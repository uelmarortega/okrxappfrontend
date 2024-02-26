<template>
  <div>
    <div class="p-3 flex items-center whitespace-nowrap">
      <div class="mr-auto flex items-center">
        <div class="mb-0 mr-2 flex items-center">
          <Button :to="{ name: 'huddles.list' }" variant="light" class="bg-white text-sm mr-3">
            <Fa :icon="['fal', 'chevron-left']" class="mr-1"></Fa>
            Back
          </Button>

          <h6 class="text-gray-700 font-semibold">
            Huddles
          </h6>
          
          <span class="text-danger ml-2">
            (Deleted)
          </span>
        </div>
      </div>

      <Filters :query="query" />
    </div>

    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'huddles'" identifierField="huddle_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Huddle Name
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Department
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap">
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
              Deleted Date
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
              Action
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
          <td class="border-r border-b text-base py-2 px-4">
            <ClientName :huddle="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <Members :huddle="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center">
            <DaysInput :value="getFrequencyDays(row)" readOnly />
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 whitespace-nowrap">
            {{ useDateFormatter().formatDateTime(row.deleted_at) }}
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <Action :huddle="row" />
          </td>
        </template>
      </Table>
      <div v-else class="grow mb-20 flex flex-col justify-center items-center">
        <p class="text-center text-lg font-semibold">No Huddles available.</p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { huddleStore } from '@/stores/huddle/huddle'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import ClientName from './components/ClientName.vue'
import DaysInput from './components/DaysInput/index.vue'
import Filters from './components/Filters/index.vue'
import Members from './components/Members/index.vue'
import Action from './components/Action.vue'

// state
const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const query = ref({
  trashed: true,
  search: null,
  role: null,
  client_id: null,
  department_id: null,
  order_by: 'deleted_at',
  order_direction: 'DESC',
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
