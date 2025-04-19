<template>
  <div>
    <Table v-if="!noData" ref="table" :query="urlQuery" :ajaxUrl="'sessions'" identifierField="session_id"
      @initialLoaded="handleWhenLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Schedule</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Duration</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Status</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Action</th>
        </tr>
      </template>

      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          {{ format(parseISO(row.started_at || row.session_date), 'cccc, LLL do, yyyy') }}
        </td>

        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          {{
      row.timers.filter((i: any) => i.timerable_id === row.session_id)[0]?.time_run_in_milliseconds === 0 ?
        '--' : useDateFormatter().humanReadableTimeStringV2(row.timers.filter((i: any) => i.timerable_id ===
          row.session_id)[0]?.time_run_in_milliseconds)
    }}
        </td>

        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <div>

            <div v-if="row.status === 'missed'" class="__missed __report-status">
              Missed
            </div>
            <div v-else-if="row.status === 'completed'" class="__completed __report-status">
              Conducted
            </div>
            <div v-else-if="row.status === 'pending'"
              class="border border-gray-500 bg-gray-300 text-gray-500 dark:border-gray-600 dark:bg-black-800 __report-status">
              Pending
            </div>
          </div>
        </td>

        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <router-link class="text-primary border border-b p-1 rounded-md !text-gray-800 dark:bg-black-600 dark:border-gray-600 dark:!text-white"
            :to="{ name: 'one_on_one', params: { one_on_one_id: row.one_on_one_id }, query: { session_date: row.session_date } }"
            v-tippy="'Go To Room'">
            Go To Room
          </router-link>
        </td>
      </template>

    </Table>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed } from 'vue'
import { parseISO, format } from 'date-fns'

// store
import { sessionStore } from '@/stores/session/session';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  },
})

const noData = ref(false)
const urlQuery = computed(() => {
  return {
    sessionable_id: props.oneOnOne.one_on_one_id,
    sessionable_type: 'one_on_one',
    eager_loads: ['attendances.user.profile', 'timers'],
    order_by: 'session_date',
    order_direction: 'desc',
    // add a not in condition for onschedule here
  }
})


function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
  sessionStore().merge(data.data)
}


</script>

<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  text-transform: capitalize;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

  &.__completed {
    color: #4D11F6;
    border: 1px solid #4D11F6;
    background-color: #4d11f62e;
  }

  &.__pending {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }

  &.__missed {
    color: #ff4e66;
    border: 1px solid #ff4e66;
    background-color: #ffa95333;
  }
}
</style>
