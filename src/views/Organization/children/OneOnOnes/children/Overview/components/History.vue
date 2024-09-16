<template>
  <div class="flex justify-between mx-4">
    <div class="text-md font-semibold">1:1 Meeting Room History</div>

    <ButtonGroup v-model="initialSelection" :options="selections" size="sm" class="h-[30px]" />
  </div>

  <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'sessions'" identifierField="session_id"
    @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
    <template v-slot:header>
      <tr class="bg-gray-50 text-center th:border-r">
        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
          Date
        </th>
        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
          Status
        </th>
        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
          Attendees
        </th>
        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
          Duration
        </th>
        <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
          Action
        </th>
      </tr>
    </template>
    <template v-slot:body="row">
      <td class="border-r border-b text-base py-2 px-4">
        {{ row.session_date }}
      </td>
      <td class="border-r border-b text-base py-2 px-4 text-center">
        <Status :session="row" />
      </td>
    </template>
  </Table>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { sessionStore } from '@/stores/session/session';

// atomic components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import Status from './Status.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const busy = ref(false)
const currentDate = ref(new Date())
const initialSelection = ref('all')

const selections = [
  { label: 'All', value: 'all' },
  { label: 'Conducted', value: 'conducted' },
  { label: 'Missed', value: 'missed' },
]

const query = ref({
  sessionable_id: props.oneOnOne.one_on_one_id,
  sessionable_type: 'one_on_one',
  eager_loads: ['attendances.user.profile', 'timers'],
  order_by: 'session_date',
  order_direction: 'desc',
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}
function mergeLoaded(data: any) {
  sessionStore().merge(data.data)
}

</script>