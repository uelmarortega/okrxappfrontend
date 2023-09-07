<template>
  <div class="p-3">
    <Table
      v-if="!noData"
      ref="jobPostTable"
      :query="query"
      :ajaxUrl="'huddles'"
      identifierField="huddle_id"
      @initialLoaded="handleWhenLoaded"
    >
      <templatec v-slot: header>
        <th class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">
          Huddle Name
        </th></templatec
      >
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 text-center">Department</td></template
      >
    </Table>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

const noData = ref(false)
const query = computed(() => {
  return {
    //
  }
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}
</script>
