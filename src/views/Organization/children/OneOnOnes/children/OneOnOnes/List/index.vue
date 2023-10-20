<template>
  <div class="p-3 pt-0">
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
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Client Name
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Room Name
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Leader</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Member</th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Frequency
          </th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Time
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
            Action Today
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          <ClientName :oneOnOne="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4">{{ row.name }}</td>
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
        <td class="border-r border-b text-base py-2 px-4 text-center">Action</td>
      </template>
    </Table>
    <div v-else class="grow mb-20 flex flex-col justify-center items-center">
      <p class="text-center text-lg font-semibold">No 1:1s Available.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

// relative components
import OneOnOneParticipants from './components/OneOnOneParticipants/index.vue'
import ClientName from './components/ClientName.vue'
import Frequency from './components/Frequency.vue'

// store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const props = defineProps({
  filterQuery: {
    type: Object,
    required: true
  }
})

const noData = ref(false)
const query = computed(() => {
  return {
    eager_loads: [
      'organization',
      'oneOnOneUsers',
      'oneOnOneUsers.user',
      'oneOnOneUsers.user.profile',
      'oneOnOneUsers.user.organizations',
      'oneOnOneClient',
      'schedule',
      'oneOnOneClient.organization'
    ],
    ...props.filterQuery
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
