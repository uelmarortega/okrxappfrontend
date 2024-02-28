<template>
  <div>
    <div class="p-3 flex items-center whitespace-nowrap">
      <div class="mr-auto flex items-center">
        <div class="mb-0 mr-2 flex items-center">
          <Button :to="{ name: 'one_on_ones.list' }" variant="light" class="bg-white text-sm mr-3">
            <Fa :icon="['fal', 'chevron-left']" class="mr-1"></Fa>
            Back
          </Button>

          <h6 class="text-gray-700 font-semibold">
            1-on-1 Meetings
          </h6>

          <span class="text-danger ml-2">
            (Deleted)
          </span>
        </div>
      </div>

      <Filters :query="query" />
    </div>

    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'one_on_ones'" identifierField="one_on_one_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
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
            <th style="width: 110px" class="px-4 py-2 text-gray-700 text-center font-bold text-base">
              Deleted Date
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
          <td class="border-r border-b text-base py-2 px-4">
            {{ row.name }}
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <OneOnOneParticipants :oneOnOne="row" :role="'leader'" />
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <OneOnOneParticipants :oneOnOne="row" :role="'member'" />
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 whitespace-nowrap">
            {{ useDateFormatter().formatDateTime(row.deleted_at) }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center">
            <Action :one-on-one="row" />
          </td>
        </template>
      </Table>
      <div v-else class="grow mb-20 flex flex-col justify-center items-center">
        <p class="text-center text-lg font-semibold">No 1:1s Available.</p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import ClientName from '../List/components/ClientName.vue'
import Filters from '../List//components/Filters/index.vue'
import Action from './components/Action.vue'
import OneOnOneParticipants from '../List/components/OneOnOneParticipants/index.vue'

// state
const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const query = ref({
  trashed: true,
  search: null,
  role: null,
  client_id: null,
  order_by: 'deleted_at',
  order_direction: 'DESC',
  eager_loads: [
    'oneOnOneUsers',
    'oneOnOneUsers.user',
    'oneOnOneUsers.user.profile',
    'oneOnOneUsers.user.organizations',
    'oneOnOneClient',
    'schedule',
    'oneOnOneClient.organization',
    'latestSession',
  ]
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
