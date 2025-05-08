<template>
  <div>
    <div class="p-3 flex items-center whitespace-nowrap">
      <div class="mr-auto flex items-center">
        <div class="mb-0 mr-2 flex items-center">
          <Button :to="{ name: 'retrospectives.list' }" :variant="isDark ? 'primary' : 'light'" class="bg-white text-sm mr-3 dark:!bg-black-600 dark:focus:ring-0 dark:!text:white">
            <Fa :icon="['fal', 'chevron-left']" class="mr-1"></Fa>
            Back
          </Button>

          <h6 class="text-gray-700 font-semibold dark:text-white">
            Retrospectives
          </h6>

          <span class="text-danger ml-2">
            (Archived)
          </span>
        </div>
      </div>

      <Filters :query="query" />
    </div>

    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'retrospectives'" identifierField="retrospective_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Board Name
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Facilitator
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Schedule
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Members
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Action Items
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Status
            </th>
            <th style="width: 110px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Archived Date
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400">
              Actions
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <div class="flex items-center">
              <img :src="retroImage(row)" class="w-[40px] h-[40px] rounded object-cover" />
              <div class="ml-3 mr-auto">
                <p class="mb-0 text-primary dark:text-white">{{ row.name }}</p>
                <p v-if="row.retrospective_format" class="mb-0 text-gray-500">
                  {{ row.retrospective_format.name }}
                </p>
              </div>
            </div>
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <MemberListView :members="row.retrospective_facilitators" :moduleType="'retrospective'" />
          </td>
          <td class="border-r border-b text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <p class="whitespace-nowrap text-center" v-if="row.schedule">
              {{ useDateFormatter().formatDateTime(row.schedule.start_date + ' ' + (row.schedule.start_time || '')) }}
            </p>
            <div v-else class="text-muted">No Schedule</div>
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            {{ row.retrospective_users_count }}
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            {{ row.retrospective_action_items_count }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
            <Status :retrospective="row" />
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 whitespace-nowrap dark:border-b-gray-700 dark:border-r-gray-700">
            {{ useDateFormatter().formatDateTime(row.deleted_at) }}
          </td>
          <td class="border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
            <Action :retrospective="row" />
          </td>
        </template>
      </Table>
      <NoRetrospective v-else />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { useThemeStore } from '@/stores/theme/theme'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'

// relative components
import Filters from './components/Filters/index.vue'
import Action from './components/Action.vue'
import Status from '../List/components/Status.vue'
import NoRetrospective from '@/views/Organization/children/Retrospectives/children/List/components/NoRetrospective.vue'

// state
const isDark = computed(() => useThemeStore().theme === "dark")
const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const query = ref({
  trashed: true,
  search: null,
  status: null,
  role: null,
  order_by: 'deleted_at',
  order_direction: 'DESC',
  eager_loads: [
    'retrospectiveFormat',
    'retrospectiveFacilitators',
    'retrospectiveFacilitators.user',
    'retrospectiveFacilitators.user.profile',
    'authRetrospectiveUser',
    'schedule',
    'latestSession',
  ],
  eager_load_counts: ['retrospectiveUsers', 'retrospectiveActionItems']
})

// functions
function retroImage(retro: any) {
  return retro.retrospective_format?.img || '/images/placeholder-image.png'
}

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  retrospectiveStore().merge(data.data)
}
</script>
