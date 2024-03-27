<template>
  <div>
    <div class="px-3 mt-[0.6rem] mb-[0.6rem] flex items-center whitespace-nowrap"
      v-if="currentRoute == 'report_outs.list'">
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">Report Outs</h6>
      </div>

      <!-- Filters -->
      <Filters :query="query" />

      <div class="ml-3 flex items-center">
        <RouterLink v-permission="'Report Outs.create'" v-slot="{ href, navigate }" :to="{ name: 'report_outs.create' }">
          <Button :href="href" @click="navigate" class="rounded-md py-[0.5rem]" size="xs">
            + Add
          </Button>
        </RouterLink>
        <div class="ml-2" v-permission="'Report Outs.delete-all|Report Outs.delete-own'">
          <MoreOptions />
        </div>
      </div>
    </div>
    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'report_outs'" identifierField="report_out_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Report Name
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Coverage
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Author</th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Schedule
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Status
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Actions
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 text-primary">
            <router-link :to="{ name: 'report_out', params: { report_out_id: row.report_out_id } }">
              {{ row.name }}
            </router-link>
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <Coverage :reportOut="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <Author v-if="row.author" :author="row.author" />
            <div v-else class="text-gray-500">Unknown</div>
          </td>
          <td class="border-r border-b text-base text-left py-2 px-4">
            <ReportOutDate :reportOut="row" />
          </td>
          <td class="border-r border-b text-base text-left py-2 px-4">
            <Status :reportOut="row" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center">
            <Action :reportOut="row" @removed="reload" />
          </td>
        </template>
      </Table>
      <div v-else class="grow mb-20 flex flex-col justify-center items-center">
        <p class="text-center text-lg font-semibold">No Report Outs Available.</p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Button } from 'flowbite-vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// store
import { reportOutStore } from '@/stores/report_out/report_out'

// relative components
import Filters from './components/Filters/index.vue'
import Coverage from './components/Coverage.vue'
import Author from './components/Author.vue'
import ReportOutDate from './components/ReportOutDate.vue'
import Action from './components/Action.vue'
import MoreOptions from './components/MoreOptions.vue'
import Status from './components/Status.vue'

// state
const table = ref<InstanceType < typeof Table>>()
const route = useRoute()
const router = useRouter()
const noData = ref(false)
const query = ref({
  eager_loads: ['author.profile', 'authReportOutCollaborator', 'schedule', 'latestSession'],
  search: null,
  status: null,
  role: null,
  order_by: null,
  order_direction: 'ASC'
})
const currentRoute: any = computed(() => {
  return route.name
})

// functions
function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}
function mergeLoaded(data: any) {
  reportOutStore().merge(data.data)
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