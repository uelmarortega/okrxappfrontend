<template>
  <div>
    <div class="px-3 my-[0.55rem] flex items-center whitespace-nowrap" v-if="currentRoute == 'huddles.list'">
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2 dark:text-white">Huddles</h6>
      </div>

      <Filters :query="query" />

      <div class="ml-3 flex items-center">
        <RouterLink v-permission="'Huddles.create'" v-slot="{ href, navigate }" :to="{ name: 'huddles.create' }">
          <Button :href="href" @click="navigate" class="rounded-md py-[0.5rem] mr-3" size="xs">
            + Add
          </Button>
        </RouterLink>
        <div v-permission="'Huddles.delete-own'">
          <MoreOptions />
        </div>
      </div>
    </div>

    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'huddles'" identifierField="huddle_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
            <th
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Huddle Name
            </th>
            <th
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Department
            </th>
            <th
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
              Team
            </th>
            <th
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Client</th>
            <th
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Team Members
            </th>
            <th
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Frequency
            </th>
            <th style="width: 110px"
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Time
            </th>
            <th style="width: 150px"
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Attendance
            </th>
            <th style="width: 170px"
              class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Action
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <router-link class="dark:text-white" :to="{ name: 'huddle', params: { huddle_id: row.huddle_id } }">
              {{ row.name }}
            </router-link>
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <p class="whitespace-nowrap dark:text-black-400" v-if="row.department">
              {{ row.department.name }}
            </p>
          </td>
          <td
            class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
            {{ row.team_name }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <ClientName :huddle="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <Members :huddle="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
            <DaysInput :value="getFrequencyDays(row)" readOnly />
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <p class="whitespace-nowrap dark:text-black-400" v-if="row.schedule">
              <TimeSchedule :time="row.schedule" class="ml-1" />
            </p>
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
            <Attendance :huddle="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <Action :huddle="row" @removed="reload" />
          </td>
        </template>
      </Table>
      <NoHuddles v-else />
    </div>

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { Button } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router'

// store
import { huddleStore } from '@/stores/huddle/huddle'

// common components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import ClientName from './components/ClientName.vue'
import DaysInput from './components/DaysInput/index.vue'
import Filters from './components/Filters/index.vue'
import Action from './components/Action.vue'
import Attendance from './components/Attendance.vue'
import Members from './components/Members/index.vue'
import MoreOptions from './components/MoreOptions.vue'
import NoHuddles from './components/NoHuddles.vue'

// state
const table = ref<InstanceType<typeof Table>>()
const route = useRoute()
const router = useRouter()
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

const currentRoute: any = computed(() => {
  return route.name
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
function reload() {
  table.value?.fetch()
}

watch(
  query,
  () => {
    // set filter variables from $route.query
    router.replace({ query: { ...query.value } })
  },
  { immediate: false }
)
</script>
