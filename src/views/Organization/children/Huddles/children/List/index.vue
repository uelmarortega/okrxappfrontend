<template>
  <div>
    <div class="px-3 mt-[0.6em] mb-[0.6rem] flex items-center whitespace-nowrap" v-if="currentRoute == 'huddles.list'">
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">Huddles</h6>
      </div>

      <Filters :query="query" />

      <div class="ml-3 flex items-center">
        <RouterLink v-permission="'Huddles.create'" v-slot="{ href, navigate }" :to="{ name: 'huddles.create' }">
          <Button :href="href" @click="navigate" class="rounded-md py-[0.5rem]" size="xs">
            + Add
          </Button>
        </RouterLink>
        <div class="ml-2" v-permission="'Huddles.delete-own'">
          <MoreOptions />
        </div>
      </div>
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
              Time
            </th>
            <th style="width: 150px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
              Attendance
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
