<template>
  <div>
    <div class="px-3 mt-[0.6em] mb-[0.6rem] flex items-center whitespace-nowrap"
      v-if="currentRoute == 'win_win_reports.list'">
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">WIN:WIN Agreements</h6>
      </div>

      <!-- Filters -->
      <Filters :query="query" />

      <div class="ml-3 flex items-center">
        <RouterLink v-permission="'WIN:WIN Reports.create'" v-slot="{ href, navigate }" :to="{ name: 'win_win_reports.create' }">
          <Button :href="href" @click="navigate" class="rounded-md py-[0.5rem]" size="xs">
            + Add
          </Button>
        </RouterLink>
        <div class="ml-2" v-permission="'WIN:WIN Reports.delete-own'">
          <MoreOptions />
        </div>
      </div>
    </div>
    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'win_win_reports'" identifierField="win_win_report_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r">
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Status
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Schedule
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Member</th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Type of Review
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base w-[300px]">
              Template
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Leader/Facilitator
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Client</th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
              Action
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4">
            <Status :status="row.status" />
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <p class="whitespace-nowrap flex" v-if="row.schedule">
              {{ useDateFormatter().formatDate(row.schedule.start_date) }} @
              <TimeSchedule :time="row.schedule" class="ml-1" />
            </p>
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <WinWinParticipants :winWin="row" :participantId="row.user_id" />
          </td>
          <td class="border-r border-b text-base py-2 px-4">{{ row.review_type }}</td>
          <td class="border-r border-b text-base py-2 px-4">{{ row.tsd_feedback.name }}</td>
          <td class="border-r border-b text-base py-2 px-4">
            <WinWinParticipants :winWin="row" :participantId="row.facilitator_id" />
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <ClientName :winWin="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center">
            <Action :winWinReport="row" @removed="reload" />
          </td>
        </template>
      </Table>
      <div v-else class="grow mb-20 flex flex-col justify-center items-center">
        <p class="text-center text-lg font-semibold">No WIN:WINs Available.</p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { Button } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { winWinReportStore } from '@/stores/win_win/win_win_report'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

// relative components
import Filters from './components/Filters/index.vue'
import WinWinParticipants from './components/WinWinParticipants/index.vue'
import ClientName from './components/ClientName.vue'
import Action from './components/Action.vue'
import MoreOptions from './components/MoreOptions.vue'

// state
const table = ref<InstanceType<typeof Table>>()
const route = useRoute()
const router = useRouter()
const noData = ref(false)
const query = ref({
  search: null,
  auth_role: null,
  order_by: null,
  client_id: null,
  order_direction: 'ASC',
  eager_loads: [
    'schedule',
    'user.profile',
    'facilitator.profile',
    'winWinReportClient',
    'winWinReportClient.organization',
    'latestSession',
    'tsdFeedback'
  ]
})

const currentRoute: any = computed(() => {
  return route.name
})

// methods
function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}
function mergeLoaded(data: any) {
  winWinReportStore().merge(data.data)
}
function reload() {
  table.value?.fetch()
}

watch(
  query,
  () => {
    // set filter variables from $route.query
    router.replace({ query: { ...query.value } })
  },
  { immediate: false }
)
</script>
