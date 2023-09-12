<template>
  <div class="p-3">
    <Table
      v-if="!noData"
      ref=""
      :query="query"
      :ajaxUrl="'one_on_ones'"
      identifierField="one_on_one_id"
      @initialLoaded="handleWhenLoaded"
      @loaded="mergeLoaded"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">
            Client Name
          </th>
          <th class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">
            Room Name
          </th>
          <th class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">Leader</th>
          <th class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">Member</th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base"
          >
            Frequency
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-left font-normal text-base">
            Time
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-left font-normal text-base">
            Action Today
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          <ClientName :oneOnOne="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4">{{ row.name }}</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          <OneOnOneParticipants :oneOnOne="row" :role="'leader'" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          <OneOnOneParticipants :oneOnOne="row" :role="'member'" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Frequency</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Time</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Action</td>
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
import OneOnOneParticipants from './components/OneOnOneParticipants/index.vue'

import ClientName from './components/ClientName.vue'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const noData = ref(false)
const query = computed(() => {
  return {
    eager_loads: ['organization', 'oneOnOneUsers', 'oneOnOneUsers.user', 'oneOnOneUsers.user.profile', 'oneOnOneUsers.user.organizations']
  }
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  oneOnOneStore().merge(data.data)
}
</script>
@/stores/one_on_one/one_on_one
