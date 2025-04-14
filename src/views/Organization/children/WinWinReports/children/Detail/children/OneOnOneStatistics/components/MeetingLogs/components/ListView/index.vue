<template>
  <div>
    <Table v-if="!noData" ref="table" :query="urlQuery" :ajaxUrl="'one_on_ones'" identifierField="one_on_one_id"
      @initialLoaded="handleWhenLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
          <th
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Client Name
          </th>
          <th
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Room Name
          </th>
          <th
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Leader</th>
          <th
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Member</th>
          <th style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Frequency
          </th>
          <th style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Time Slot
          </th>
          <th style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Statistic
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''" @click="handleClicked(row)">
          <ClientName :oneOnOne="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''" @click="handleClicked(row)">
          <router-link class="text-primary dark:text-white"
          :to="{ name: 'one_on_one.overview', params: { one_on_one_id: row.one_on_one_id } }">
          {{ row.name }}
        </router-link>
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''" @click="handleClicked(row)">
          <OneOnOneParticipants :oneOnOne="row" :role="'leader'" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''" @click="handleClicked(row)">
          <OneOnOneParticipants :oneOnOne="row" :role="'member'" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''" @click="handleClicked(row)">
          <Frequency isDefaultWeekly :oneOnOne="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''" @click="handleClicked(row)">
          <p class="whitespace-nowrap" v-if="row.schedule">
            <TimeSchedule :time="row.schedule" class="ml-1" />
          </p>
        </td>
        <td class="border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50 dark:bg-black-800' : ''" @click="handleClicked(row)">
          <Fa v-tippy="'View Details'" class="text-primary dark:text-black-400 dark:hover:text-white" :icon="['fal', 'arrow-up-right-from-square']" />
        </td>
      </template>
    </Table>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed } from 'vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

// store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// relative components
import ClientName from '@/views/Organization/children/OneOnOnes/children/List/components/ClientName.vue'
import OneOnOneParticipants from '@/views/Organization/children/OneOnOnes/children/List/components/OneOnOneParticipants/index.vue'
import Frequency from '@/views/Organization/children/OneOnOnes/children/List/components/Frequency.vue'

const props = defineProps({
  winWinReport: {
    type: Object,
    required: true
  },
  query: {
    type: Object,
    default: () => ({})
  },
  oneOnOne: {
    type: Object,
    required: true
  }
})

const noData = ref(false)
const emit = defineEmits(['view'])
const urlQuery = computed(() => {
  return {
    ...props.query,
    search: null,
    role: null,
    order_by: null,
    order_direction: 'ASC',
    eager_loads: [
      'oneOnOneUsers',
      'oneOnOneUsers.user',
      'oneOnOneUsers.user.profile',
      'oneOnOneUsers.user.organizations',
      'oneOnOneClient',
      'schedule',
      'oneOnOneClient.organization'
    ],
    eager_load_counts: ['completedOneOnOneSessions', 'missedOneOnOneSessions'],
  }
})

// methods
function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
  oneOnOneStore().merge(data.data)
}

function handleClicked(data: any) {
  emit('view', data)
}
</script>