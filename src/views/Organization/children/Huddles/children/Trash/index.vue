<template>
  <div>
    <div class="p-3 flex items-center whitespace-nowrap">
      <div class="mr-auto flex items-center">
        <div class="mb-0 mr-2 flex items-center">
          <Button :to="{ name: 'huddles.list' }" :variant="isDark ? 'primary' : 'light'" class="bg-white text-sm mr-3 dark:!bg-black-600 dark:focus:ring-0 dark:!text:white">
            <Fa :icon="['fal', 'chevron-left']" class="mr-1"></Fa>
            Back
          </Button>

          <h6 class="text-gray-700 font-semibold dark:text-white">
            Huddles
          </h6>

          <span class="text-danger ml-2">
            (Archived)
          </span>
        </div>
      </div>

      <Filters :query="query" />
    </div>

    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'huddles'" identifierField="huddle_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Huddle Name
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Department
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
              Team
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Client</th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Team Members
            </th>
            <th style="width: 110px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Archived Date
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Action
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-white">
            {{ row.name }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <p class="whitespace-nowrap" v-if="row.department">
              {{ row.department.name }}
            </p>
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            {{ row.team_name }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <ClientName :huddle="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <Members :huddle="row" />
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 whitespace-nowrap dark:border-b-gray-700 dark:border-r-gray-700">
            {{ useDateFormatter().formatDateTime(row.deleted_at) }}
          </td>
          <td class="border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <Action :huddle="row" />
          </td>
        </template>
      </Table>
      <NoHuddles v-else />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { huddleStore } from '@/stores/huddle/huddle'
import { useThemeStore } from '@/stores/theme/theme'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import ClientName from '../List/components/ClientName.vue'
import Filters from './components/Filters/index.vue'
import Members from '../List/components/Members/index.vue'
import Action from './components/Action.vue'
import NoHuddles from '@/views/Organization/children/Huddles/children/List/components/NoHuddles.vue'

// state
const isDark = computed(() => useThemeStore().theme === "dark")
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
</script>
