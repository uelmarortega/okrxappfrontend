<template>
  <div>
    <!-- A grid display of Current Month Usage Cost, Total Tokens Consumed, Total Minutes Transcribed, Overall Usage Cost -->
    <div v-if="statistics" class="grid grid-cols-1 md:grid-cols-4 gap-4 p-6">
      <div class="bg-white rounded-lg shadow-md p-6 border">
        <div class="text-lg font-semibold mb-3">Current Month Usage Cost</div>
        <div class="text-2xl font-semibold">{{ fm.from(statistics.current_month_cost, { symbol: '$' }) }}</div>
      </div>
      <div class="bg-white rounded-lg shadow-md p-6 border">
        <div class="text-lg font-semibold mb-3">Total Tokens Consumed</div>
        <div class="text-2xl font-semibold">{{ useFloat().placeCommas(statistics.current_month_tokens) }}</div>
      </div>
      <div class="bg-white rounded-lg shadow-md p-6 border">
        <div class="text-lg font-semibold mb-3">Total Transcribed Audio</div>
        <div class="text-2xl font-semibold">{{ useDateFormatter().humanReadableTimeStringV2(statistics.current_month_transcript_audio_duration * 1000, "--") }}</div>
      </div>
      <div class="bg-white rounded-lg shadow-md p-6 border">
        <div class="text-lg font-semibold mb-3">Overall Usage Cost</div>
        <div class="text-2xl font-semibold">{{ fm.from(statistics.overall_cost, { symbol: '$' }) }}</div>
      </div>
    </div>

    <div class="p-6 flex items-center">
      <div class="text-lg font-semibold mr-3">AI Usage</div>
    </div>
    <Table ref="table" :ajaxUrl="'ai_usages'" identifierField="ai_usage_id"
      class="border-x-0 text-center" tableClass="!bg-transparent">
      <template v-slot:header>
        <tr class="bg-gray-50 th:border-r">
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">Model</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">Usage</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">Cost</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">Date</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          {{ row.model }}
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          <Usage :aiUsage="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          ${{ row.total_cost }}
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          {{ useDateFormatter().formatDateTime(row.created_at) }}
        </td>
      </template>
    </Table>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'
import { FormatMoney } from 'format-money-js'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import Usage from './components/Usage.vue'
import { aiUsageStore } from '@/stores/ai/ai_usage';
import useReadable from '@/composables/utils/useReadable';
import useFloat from '@/composables/utils/useFloat';

const fm = new FormatMoney({
  decimals: 2
});

// state
const table = ref<InstanceType<typeof Table>>()
const statistics = ref<{
  current_month_cost: number,
  current_month_tokens: number,
  current_month_transcript_audio_duration: number,
  overall_cost: number
}>()

// functions
function fetchStatistics() {
  aiUsageStore().fetchStatistics().then((data: any) => {
    statistics.value = data
  })
}

onMounted(() => {
  fetchStatistics()
})
</script>
