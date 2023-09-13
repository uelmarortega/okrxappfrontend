<template>
  <div class="p-3">
    <Table
      v-if="!noData"
      ref=""
      :query="query"
      :ajaxUrl="'win_win_reports'"
      identifierField="win_win_report_id"
      @initialLoaded="handleWhenLoaded"
      @loaded="mergeLoaded"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Status
          </th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Schedule
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Type of Review
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Template</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Leader/Facilitator
          </th>
          <th class="px-4 py-2 text-gray-700 text-center font-bold text-base">Client</th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
            Details
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">status</td>
        <td class="border-r border-b text-base py-2 px-4">schedule</td>
        <td class="border-r border-b text-base py-2 px-4">Type of Review</td>
        <td class="border-r border-b text-base py-2 px-4">Template</td>
        <td class="border-r border-b text-base py-2 px-4">Leader/Facilitator</td>
        <td class="border-r border-b text-base py-2 px-4">Client</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Details</td>
      </template>
    </Table>
    <div v-else class="grow mb-20 flex flex-col justify-center items-center">
      <p class="text-center text-lg font-semibold">No Users Available.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components

import { winWinReportStore } from '@/stores/win_Win/win_win_report'

const noData = ref(false)
const query = computed(() => {
  return {}
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  winWinReportStore().merge(data.data)
}
</script>
@/stores/one_on_one/one_on_one
