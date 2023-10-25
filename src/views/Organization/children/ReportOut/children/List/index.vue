<template>
  <div class="p-3 pt-0">
    <Table v-if="!noData" ref="" :query="query" :ajaxUrl="'report_outs'" identifierField="report_out_id"
      @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Report Name
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Coverage
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Author
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Schedule
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Status
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Actions
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          {{ row.name }}
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          <Coverage :reportOut="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          <Author :author="row.author" />
        </td>
        <td class="border-r border-b text-base text-left py-2 px-4">
          <ReportOutDate :reportOut="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          <p class="whitespace-nowrap text-center" v-if="row.schedule">
            <Status :status="row.schedule.status" />
          </p>
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Actions</td>
      </template>
    </Table>
    <div v-else class="grow mb-20 flex flex-col justify-center items-center">
      <p class="text-center text-lg font-semibold">No Report Outs Available.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'

// relative components
import Coverage from './components/Coverage.vue'
import Author from './components/Author.vue'
import ReportOutDate from './components/ReportOutDate.vue'

// store
import { reportOutStore } from '@/stores/report_out/report_out'

const props = defineProps({
  filterQuery: {
    type: Object,
    required: true
  }
})

const noData = ref(false)
const query = computed(() => {
  return {
    eager_loads: [
      'author.profile',
      'authReportOutCollaborator',
      'schedule'
    ],
    ...props.filterQuery
  }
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

<style lang="scss" scoped>
.retro-format-image {
  width: 60px;
  height: 60px;
  border-radius: 0.35rem;
  object-fit: cover;
}

.action-options {
  .view-retrospective-btn {
    color: var(--gray-600);

    &:hover {
      color: var(--primary);
    }
  }

  .edit-retrospective-btn {
    color: var(--gray-600);

    &:hover {
      color: var(--primary);
    }
  }
}
</style>
@/stores/report_out/report_out