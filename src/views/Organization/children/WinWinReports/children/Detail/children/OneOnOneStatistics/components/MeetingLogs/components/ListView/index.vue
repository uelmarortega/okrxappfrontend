<template>
  <div>
    <Table v-if="!noData" ref="table" :query="urlQuery" :ajaxUrl="'one_on_ones'" identifierField="one_on_one_id"
      @initialLoaded="handleWhenLoaded">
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
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Frequency
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Time
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
            Statistic
          </th>
        </tr>
      </template>
      <template v-slot:body="row" class="test-class">
        <td class="border-r border-b text-base py-2 px-4"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50' : ''" @click="handleClicked(row)">
          <ClientName :oneOnOne="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50' : ''" @click="handleClicked(row)">
          <router-link class="text-primary"
            :to="{ name: 'one_on_one.main', params: { one_on_one_id: row.one_on_one_id } }">
            {{ row.name }}
          </router-link>
        </td>
        <td class="border-r border-b text-base py-2 px-4"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50' : ''" @click="handleClicked(row)">
          <OneOnOneParticipants :oneOnOne="row" :role="'leader'" />
        </td>
        <td class="border-r border-b text-base py-2 px-4"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50' : ''" @click="handleClicked(row)">
          <OneOnOneParticipants :oneOnOne="row" :role="'member'" />
        </td>
        <td class="border-r border-b text-base py-2 px-4"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50' : ''" @click="handleClicked(row)">
          <Frequency isDefaultWeekly :oneOnOne="row" />
        </td>
        <td class="border-r border-b text-base text-center py-2 px-4"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50' : ''" @click="handleClicked(row)">
          <p class="whitespace-nowrap" v-if="row.schedule">
            <TimeSchedule :time="row.schedule" class="ml-1" />
          </p>
        </td>
        <td class=" border-b text-base py-2 px-4 text-center"
          :class="row.one_on_one_id == oneOnOne?.one_on_one_id ? 'bg-blue-50' : ''" @click="handleClicked(row)">
          <Fa v-tippy="'View Details'" class="text-primary" :icon="['fal', 'arrow-up-right-from-square']" />
        </td>
      </template>
    </Table>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'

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