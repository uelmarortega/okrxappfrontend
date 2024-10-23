<template>
  <div>
    <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'coaching_logs'" identifierField="one_on_one_id"
      @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Log No</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Status</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Purpose</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Coaching Date</th>
          <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base">Period Covered</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base text-center py-2 px-4">
          {{ formattedLog(row) }}
        </td>
        <td class="border-r border-b text-base py-2 px-4">

        </td>
        <td class="border-r border-b text-base py-2 px-4">
          {{ row.purpose }}
        </td>
        <td class="border-r border-b text-base py-2 px-4">

        </td>
        <td class="border-r border-b text-base py-2 px-4">
          <span v-if="formattedPeriodRange(row) === 'No date period covered'" class="text-gray-500">
            {{ formattedPeriodRange(row) }}
          </span>
          <span v-else>
            {{ formattedPeriodRange(row) }}
          </span>
        </td>
      </template>
    </Table>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { format, parseISO } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { CoachingLog } from '@/types/Macro/CoachingLog'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// stores
import { coachingLogStore } from '@/stores/macro/coaching_log'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object,
  },
})

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)

// const oneOnOneUsers = computed(() =>
//   oneOnOneUserStore().entries.filter(
//     (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
//   )
// )

// const leader = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'leader'))
// const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))

const query = ref({
  sessionable_id: props.oneOnOne?.one_on_one_id,
  // leader_id: leader.value?.user_id,
  // member_id: member.value?.user_id,
  order_direction: 'ASC',
  eager_loads: [
    'Session',
  ]
})


function formattedPeriodRange(log: CoachingLog) {
  const startDate = log.coaching_period_start_date;
  const endDate = log.coaching_period_end_date;

  // Check if both dates are present
  if (!startDate || !endDate) {
    return 'No date period covered';
  }

  // Parse and format the dates
  const formattedStartDate = format(parseISO(startDate), 'd MMM y');
  const formattedEndDate = format(parseISO(endDate), 'd MMM y');

  return `${formattedStartDate} - ${formattedEndDate}`;
}

function formattedLog(log: CoachingLog) {
  if (log) {
    if (log.coaching_log_id < 1000) {
      return ('0000' + log.coaching_log_id).slice(-4)
    } else {
      return log.coaching_log_id
    }
  }
  return;
}


// methods
function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}
function mergeLoaded(data: any) {
  coachingLogStore().merge(data.data)
}
</script>