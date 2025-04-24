<template>
  <div>
    <div class="p-3 flex items-center whitespace-nowrap">
      <div class="mr-auto flex items-center">
        <div class="mb-0 mr-2 flex items-center">
          <Button :to="{ name: 'report_outs.list' }" :variant="isDark ? 'primary' : 'light'" class="bg-white text-sm mr-3 dark:!bg-black-600 dark:focus:ring-0 dark:!text:white">
            <Fa :icon="['fal', 'chevron-left']" class="mr-1"></Fa>
            Back
          </Button>

          <h6 class="text-gray-700 font-semibold dark:text-white">
            Report Outs
          </h6>

          <span class="text-danger ml-2">
            (Archived)
          </span>
        </div>
      </div>

      <Filters :query="query" />
    </div>

    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'report_outs'" identifierField="report_out_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Report Name
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Coverage
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Author</th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Schedule</th>
            <th style="width: 110px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Archived Date
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-700">
              Actions
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 text-primary dark:border-b-gray-700 dark:border-r-gray-700 dark:text-white">
            {{ row.name }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <Coverage :reportOut="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <Author v-if="row.author" :author="row.author" />
            <div v-else class="text-gray-500">Unknown</div>
          </td>
          <td class="border-r border-b text-base text-left py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <ReportOutDate :reportOut="row" />
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 whitespace-nowrap dark:border-b-gray-700 dark:border-r-gray-700">
            {{ useDateFormatter().formatDateTime(row.deleted_at) }}
          </td>
          <td class="border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
            <Action :reportOut="row" />
          </td>
        </template>
      </Table>
      <NoReportOuts v-else />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { reportOutStore } from '@/stores/report_out/report_out'
import { useThemeStore } from '@/stores/theme/theme'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import Filters from './components/Filters/index.vue'
import Action from './components/Action.vue'
import Coverage from '../List/components/Coverage.vue'
import Author from '../List/components/Author.vue'
import ReportOutDate from '../List/components/ReportOutDate.vue'
import NoReportOuts from '@/views/Organization/children/ReportOuts/children/List/components/NoReportOuts.vue'

// state
const isDark = computed(() => useThemeStore().theme === "dark")
const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const query = ref({
  trashed: true,
  eager_loads: ['author.profile', 'authReportOutCollaborator', 'schedule', 'latestSession'],
  search: null,
  status: null,
  role: null,
  order_by: 'deleted_at',
  order_direction: 'DESC'
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  reportOutStore().merge(data.data)
}
</script>
