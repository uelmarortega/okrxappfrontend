<template>
  <div class="mx-4">
    <div class="flex justify-between mb-4">
      <div class="text-md dark:text-white">Retrospective History</div>

      <ButtonGroup v-model="initialSelection" :options="selections" size="sm" class="h-[30px]" />
    </div>

    <Table
      v-if="!noData"
      ref="table"
      :query="query"
      :ajaxUrl="'retrospectives'"
      identifierField="retrospective_id"
      @initialLoaded="handleWhenLoaded"
      @loaded="mergeLoaded"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Date</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Status</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Attendees
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Duration</th>
          <th
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
            style="width: 300px"
          >
            Action
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <SessionDate :retrospective="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <Status :retrospective="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <Attendance :retrospective="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <SessionDuration :retrospective="row" />
        </td>
        <td class="border-r border-b text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <div class="flex items-center justify-center">
            <Action :retrospective="row" />
            <RecorderStatus :retrospective="row" />
          </div>
        </td>
      </template>
    </Table>

    <div v-else>
      <div class="flex flex-col items-center">
        <img class="mr-2 mb-10" src="@/assets/images/empty_list/no-1on1.svg" />
        <p class="text-2xl font-normal mb-4 text-slate-700">No History Meetings</p>
        <p class="text-[15px] font-normal text-slate-600">
          There are no recorded meetings at this time. Once meetings take place,
        </p>
        <p class="text-[15px] font-normal text-slate-600">
          you’ll find a history of past discussions, feedback, and action points to help track
          progress
        </p>
        <p class="text-[15px] font-normal text-slate-600">and stay aligned with your goals.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { useRoute } from 'vue-router'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// atomic components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import Status from './components/Status.vue'
import Attendance from './components/Attendance/index.vue'
import SessionDate from './components/SessionDate.vue'
import SessionDuration from './components/SessionDuration.vue'
import Action from './components/Action.vue'
import RecorderStatus from './components/RecorderStatus.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

const route = useRoute()
const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const initialSelection = ref('all')

const selections = [
  { label: 'All', value: 'all' },
  { label: 'Conducted', value: 'completed' },
  { label: 'Missed', value: 'missed' }
]

const query = computed(() => {
  const baseQuery = {
    ...(route.query.trashed && { trashed: route.query.trashed }),
    include_children_of: props.retrospective.retrospective_id,
    order_by: 'id',
    order_direction: 'DESC',
    eager_loads: [
      'retrospectiveFormat',
      'schedule',
      'latestSession.attendances.user.profile',
      'latestSession.stopwatch',
      'retrospectiveUsers.user.profile'
    ],
    eager_load_counts: ['retrospectiveUsers', 'retrospectiveActionItems']
  }

  if (initialSelection.value !== 'all') {
    // @ts-ignore
    baseQuery.status = initialSelection.value
  }

  return baseQuery
})
function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}
function mergeLoaded(data: any) {
  retrospectiveStore().merge(data.data)
}
</script>
