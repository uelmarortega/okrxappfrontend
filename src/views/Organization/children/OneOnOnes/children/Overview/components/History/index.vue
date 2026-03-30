<template>
  <div class="mx-4">

    <div class="flex justify-between mb-4">
      <div class="text-md dark:text-white">1:1 Meeting Room History</div>

      <ButtonGroup v-model="initialSelection" :options="selections" size="sm" class="h-[30px]" />
    </div>

    <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'sessions'" identifierField="session_id"
      @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Date
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Status
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Attendees
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
            Duration
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700" style="width: 300px">
            Action
          </th>
          <th v-if="hasAbilityToFetchCost" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700" style="width: 300px">
            Cost
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          {{ format(parseISO(row.session_date), 'dd MMM yyyy') }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <Status :session="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <Attendance :session="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <div class="text-gray-600"
            :class="{ '!text-danger': row.status == 'missed', '!text-warning': row.status == 'stopped' || row.status == 'in-progress' }"
            v-if="row.status != 'pending'">
            <div v-if="row.status != 'missed'">
              <div v-tippy="'Duration'">
                {{ useDateFormatter().humanReadableTimeStringV2(row.stopwatch?.time_run_in_milliseconds, "--") }}
              </div>
            </div>
            <div v-if="row.status == 'missed'" class="capitalize">no duration</div>
          </div>
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <div class="flex space-x-1 items-center justify-center">
            <Action :one-on-one="oneOnOne" :session="row" v-tippy="'View Session'" />
            <div class="flex items-center">
              <div v-if="useSubscription().hasSubscriptionTier(Tier.Advanced)">
                <RecorderStatus :session="row" :oneOnOne="oneOnOne" />
              </div>
              <div>
                <div v-if="row.status != 'missed'">
                  <div v-tippy="'Export 1on1 Session'"
                    class="px-3 py-1 ml-2 cursor-pointer rounded border bg-white dark:bg-black-600 dark:text-white dark:border-gray-600"
                    @click="exportSession(row)">
                    <Fa :icon="['fal', 'download']"></Fa>
                  </div>
                </div>
                <div v-else>
                  <div v-tippy="'Export Unavailable'" class="px-3 py-1 ml-2 rounded border bg-gray-100 text-gray-500 dark:bg-black-900 dark:border-gray-600 dark:text-black-400">
                    <Fa :icon="['fal', 'download']"></Fa>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </td>
        <td v-if="hasAbilityToFetchCost" class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <Cost :session="row" />
        </td>
      </template>
    </Table>

    <div v-else>
      <div class=" flex flex-col items-center">
        <img class="mr-2 mb-10" src="@/assets/images/empty_list/no-1on1.svg" />
        <p class="text-2xl font-normal mb-4 text-slate-700">No History of 1:1 Meetings</p>
        <p class="text-[15px] font-normal text-slate-600">There are no recorded 1:1 meetings at this time. Once meetings
          take place,</p>
        <p class="text-[15px] font-normal text-slate-600">you’ll find a history of past
          discussions, feedback, and action points to help track progress</p>
        <p class="text-[15px] font-normal text-slate-600">and stay aligned with your goals.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue';
import { format, parseISO } from 'date-fns'
import { useRouter, useRoute } from 'vue-router'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// stores
import { sessionStore } from '@/stores/session/session';

// atomic components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Table from '@/components/atomic-design/molecules/Table.vue'


// relative components
import Status from './components/Status.vue'
import Attendance from './components/Attendance/index.vue'
import RecorderStatus from './components/RecorderStatus.vue'
import Action from './components/Action.vue'
import Cost from './components/Cost.vue';
import useSubscription from '@/composables/utils/Subscription/useSubscription';
import Tier from '@/enum/modules/subscription/Tier';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const route = useRoute()
const router = useRouter()
const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const initialSelection = ref('all')
const hasAbilityToFetchCost = ref(false)

const selections = [
  { label: 'All', value: 'all' },
  { label: 'Conducted', value: 'completed' },
  { label: 'Missed', value: 'missed' },
]

const query = computed(() => {
  const baseQuery = {
    sessionable_id: props.oneOnOne.one_on_one_id,
    sessionable_type: 'one_on_one',
    eager_loads: ['attendances.user.profile', 'stopwatch'],
    order_by: 'session_date',
    order_direction: 'DESC',
  };

  if (initialSelection.value !== 'all') {
    // @ts-ignore
    baseQuery.status = initialSelection.value;
  }

  return baseQuery;
});

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}
function mergeLoaded(data: any) {
  sessionStore().merge(data.data)
}

function exportSession(session: any) {
  setTimeout(() => {
    const newParams = { one_on_one_id: session.sessionable_id };
    const newQuery = { session_date: session.session_date, ...(route.query.trashed && { trashed: route.query.trashed }) };
    const newRouteUrl = router.resolve({ name: 'one_on_one.export_preview', params: newParams, query: newQuery }).href;

    // Open the new route in a new tab
    window.open(newRouteUrl, '_blank');
  }, 500);
}

onMounted(() => {
  // @ts-ignore
  hasAbilityToFetchCost.value = window.hasAbilityToFetchCost
})

</script>