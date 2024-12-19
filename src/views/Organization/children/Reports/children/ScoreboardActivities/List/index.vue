<template>
  <div class="h-full">
    <div class="p-3 page-report">
      <div class="flex items-center mb-4 relative z-2">
        <h5 class="page-title mr-3 flex mt-1">
          Scoreboard Activity Overview
        </h5>
      </div>
      <div class="relative z-2">
        <Filters :query="query" />
      </div>
      <div>
        <!-- @vue-ignore -->
        <!-- <Overview :activeView="activeView" :statistics="retroStatistic" :isLoading="isLoading" /> -->
      </div>

      <div class="chart">
        <!-- @vue-ignore -->
        <!-- <Charts :height="400" :statistics="retroStatistic" :chartData="retroChart" :query="query" :dateView="view" /> -->
      </div>

      <div class="pt-0">
        <div class="flex mb-2 items-center mb-3">
          <h6 class="font-regular">Scoreboard Activity</h6>
          <div class="relative flex ml-2">
            <Input v-model="query.search"
              class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
              placeholder="Search Scoreboard or Team Member" :debounce="500" style="width: 300px" />
            <div class="absolute inset-y-0 right-2 flex items-center">
              <Fa :icon="['fal', 'search']" class="text-gray-600" />
            </div>
          </div>

          <div class="ml-auto flex items-center">
            <!-- <Select @update:model-value="handleSort" :options="sortFilter" size="sm" hasAppended />
            <div class="input-group-append">
              <Button color="light" class="rounded-none rounded-r-md py-[0.45rem]" @click="switchOrder">
                {{ query.order_direction }}
              </Button>
            </div> -->

            <!-- <div v-tippy="'print table'" @click="print">
              <Fa :icon="['fal', 'print']" class="text-gray-700" />
            </div> -->
          </div>
        </div>


        <div class="py-7">
          <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'okrxs'" identifierField="okrx_id"
            @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded" :tableClass="'reports-table'" id="printableTable">
            <template v-slot:header>
              <tr class="bg-gray-50 text-center th:border-r">
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                  Scoreboard Name
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                  Type
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap">
                  Team Member/Team</th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap">
                  Last Updated
                </th>
                <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
                  Updated Details
                </th>
                <th class="px-4 py-2 text-gray-700 text-center font-bold text-base">
                  Progress (%)
                </th>
                <th class="px-4 py-2 text-gray-700 text-center font-bold text-base">
                  Action
                </th>
              </tr>
            </template>

            <template v-slot:body="row">
              <td class="border-r border-b text-base py-2 px-4" @click="toggleView(row)">
                {{ getScoreboardName(row) }}
              </td>
              <td class="border-r border-b text-base py-2 px-4" @click="toggleView(row)">

              </td>
              <td class="border-r border-b text-base py-2 px-4" @click="toggleView(row)">
                <!-- <MemberListView :members="row.retrospective_users" :moduleType="'retrospective'" /> -->
              </td>
              <td class="border-r border-b text-center text-base py-2 px-4" @click="toggleView(row)">
                <p class="whitespace-nowrap" v-if="row.schedule">
                  {{ useDateFormatter().formatDate(row.schedule.start_date, 'MMMM dd, yyyy') }}
                </p>
              </td>
              <td class="border-r border-b text-base py-2 px-4" @click="toggleView(row)">
              </td>
              <td class="border-r border-b text-base text-center py-2 px-4" @click="toggleView(row)">
                <!-- {{ sessionDurationCalculation(row.average_session_duration) }} -->
              </td>
              <td class="border-r border-b text-base text-center py-2 px-4" @click="toggleView(row)">
                <!-- <Action :retrospective="row" @removed="reload" /> -->
              </td>
            </template>
          </Table>
          <div v-else class="grow mb-20 flex flex-col justify-center items-center">
            <p class="text-center text-lg font-semibold">No Retrospectives available.</p>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, onMounted } from 'vue'
import { Button } from 'flowbite-vue'
// import { useRoute, useRouter } from 'vue-router';
import {
  format,
  endOfWeek,
  startOfWeek,
  subMonths,
  subWeeks,
  startOfQuarter,
  subQuarters,
  endOfQuarter,
  startOfYear,
  endOfYear,
  subYears,
} from "date-fns";

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { retrospectiveStore } from '@/stores/retrospective/retrospective';
import { okrxStore } from '@/stores/okrx/okrx';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

import Select from '@/components/atomic-design/atoms/Select.vue'

import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'


// relative components
import Filters from './components/Filters/index.vue'
// import Overview from './components/Overview/index.vue'
import Status from '@/views/Organization/children/Retrospectives/children/List/components/Status.vue'
import Action from '@/views/Organization/children/Retrospectives/children/List/components/Action/index.vue'
import type { Okrx } from '@/types/Okrx/Okrx';
import OkrxType from '@/enum/modules/okrx/OkrxType';
// import Charts from './components/Charts/index.vue'

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const isLoading = ref(false)

// const route = useRoute();
// const router = useRouter();

const query = ref({
  okrxable_type: 'huddle',
  huddle_id: null,
  search: null,
  eager_loads: [
    'latestActivity.causer',
  ],
})


const sortFilter = computed(() => [
  { label: 'Sort By Field', value: null },
  { label: 'Name', value: 'name' },
  { label: 'Status', value: 'status' },
  { label: 'Schedule', value: 'schedule' }
])

function getScoreboardName(data: Okrx) {
  if (data.type == OkrxType.Okr) {
    return data.objective_statement
  } else {
    return data.xfactor_statement
  }
}


function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  okrxStore().merge(data.data)
}


// function handleSort(sort: any) {
//   query.value.order_by = sort
// }

// function switchOrder() {
//   query.value.order_direction = query.value.order_direction == 'ASC' ? 'DESC' : 'ASC'
// }

function fetchData() {

}

function toggleView(data: any) {
  console.log("toggle", data)
}

function reload() {
  table.value?.fetch()
}


watch(
  [query],
  () => {
    // listens query changes
    fetchData()
  },
  { deep: true }
)

onMounted(() => {
  fetchData()
})

</script>