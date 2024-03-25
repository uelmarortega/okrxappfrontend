<template>
  <div>
    <div class="px-3 mt-[0.6em] mb-[0.6rem] flex items-center whitespace-nowrap"
      v-if="currentRoute == 'one_on_ones.list'">
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">1-on-1 Meetings</h6>
      </div>

      <!-- Filters -->
      <Filters :query="query" />

      <div class="ml-3 flex items-center">
        <RouterLink v-permission="'1:1 Meetings.create'" v-slot="{ href, navigate }"
          :to="{ name: 'one_on_ones.create' }">
          <Button :href="href" @click="navigate" class="rounded-md py-[0.5rem]" size="xs">
            + Add
          </Button>
        </RouterLink>
        <div class="ml-2" v-permission="'1:1 Meetings.delete-all|1:1 Meetings.delete-own'">
          <MoreOptions />
        </div>
      </div>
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
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Frequency
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Time Slot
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
            <router-link class="text-primary"
              :to="{ name: 'one_on_one.main', params: { one_on_one_id: row.one_on_one_id } }">
              {{ row.name }}
            </router-link>
          </td>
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
          <td class="border-r border-b text-base py-2 px-4 text-center">
            <Action :one-on-one="row" @removed="reload" />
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
import { computed, ref, watch } from 'vue'
import { Button } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router'

// store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

// relative components
import Filters from './components/Filters/index.vue'
import OneOnOneParticipants from './components/OneOnOneParticipants/index.vue'
import ClientName from './components/ClientName.vue'
import Frequency from './components/Frequency.vue'
import Action from './components/Action.vue'
import MoreOptions from './components/MoreOptions.vue'

// states
const table = ref<InstanceType<typeof Table>>()
const route = useRoute()
const router = useRouter()
const noData = ref(false)
const query = ref({
  search: null,
  role: null,
  order_by: null,
  client_id: null,
  order_direction: 'ASC',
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
  oneOnOneStore().merge(data.data)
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
