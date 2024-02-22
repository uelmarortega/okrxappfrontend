<template>
  <div class="h-full">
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
        <Overview :activeView="activeView" :statistics="oneOnOneStatistic" :isLoading="isLoading" />
      </div>

      <div class="pt-0">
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

// store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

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

const oneOnOneStatistic = computed(() => oneOnOneStore().statisticNumbers)
const prevRange = computed(() => {

})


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
  console.log("viewx", value)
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

    session_date_range: {
      from: query.value.session_date_range?.from,
      to: query.value.session_date_range?.to,
    },
  }

  oneOnOneStore().fetchOneOnOneStatisticNumbers(computedNumbers).then(() => {
    isLoading.value = false
  })
}

// fetch previous numbers




watch(
  query,
  () => {
    // listens query changes
    fetchOneOnOneStatisticNumbers()
  },
  { deep: true }
)

onMounted(() => {
  fetchOneOnOneStatisticNumbers()
})

</script>
