<template>
  <div>
    <div class="p-6 flex items-center">
      <div class="text-lg font-semibold mr-3 dark:text-white">Video Reels</div>
      <Input v-model="query.search"
        class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300"
        placeholder="Search Video Reel" :debounce="500" style="width: 280px" />
      <div class="ml-auto">
        <Button @click="create">
          <Fa :icon="['fal', 'plus']" class="mr-2" />
          Add
        </Button>
      </div>
    </div>

    <Table @loaded="handleLoaded" ref="table" :query="query" :ajaxUrl="'reels'" identifierField="reel_id"
      class="border-x-0" tableClass="!bg-transparent dark:!bg-black-900">
      <template v-slot:header>
        <tr class="bg-gray-50 th:border-r dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-2 text-gray-700 border-r dark:text-black-400 dark:border-r-gray-700 font-bold text-base">Preview</th>
          <th class="px-4 py-2 text-gray-700 border-r dark:text-black-400 dark:border-r-gray-700 font-bold text-base">Caption</th>
          <th class="px-4 py-2 text-gray-700 border-r dark:text-black-400 dark:border-r-gray-700 font-bold text-base">Details</th>
          <th class="px-4 py-2 text-gray-700 border-r dark:text-black-400 dark:border-r-gray-700 font-bold text-base">Date Added</th>
          <th class="px-4 py-2 text-gray-700 border-r dark:text-black-400 dark:border-r-gray-700 font-bold text-base">Schedule</th>
          <th class="px-4 py-2 text-gray-700 border-r dark:text-black-400 dark:border-r-gray-700 font-bold text-base">Status</th>
          <th class="px-4 py-2 text-gray-700 border-r dark:text-black-400 dark:border-r-gray-700 font-bold text-base">Action</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <ThumbnailPreview :reel="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 w-[300px] dark:text-white dark:border-b-gray-700 dark:border-r-gray-700">
          <Caption :reel="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 w-[300px] dark:border-b-gray-700 dark:border-r-gray-700">
          <Detail :reel="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          {{ useDateFormatter().formatDateTime(row.created_at) }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <Schedule :reel="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <Status :reel="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <Action :reel="row" @deleted="handleDeleted" />
        </td>
      </template>
    </Table>
    <Create @created="reload" ref="createModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Button } from 'flowbite-vue'

// stores
import { reelStore } from '@/stores/reel/reel';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

// relative components
import Caption from './components/Caption.vue'
import Schedule from './components/Schedule.vue'
import Status from './components/Status.vue'
import Action from './components/Action.vue'
import ThumbnailPreview from './components/ThumbnailPreview.vue';
import Detail from './components/Detail.vue';
import Create from './components/Create/index.vue'

// state
const query = ref({
  search: null,
  eager_loads: ['creator.profile', 'files.organization'],
})
const table = ref<InstanceType<typeof Table>>()
const createModal = ref<InstanceType<typeof Create>>()

// methods
function reload() {
  table.value?.fetch()
}
function create() {
  createModal.value?.show()
}
function handleLoaded(data: any) {
  reelStore().merge(data.data)
}
function handleDeleted() {
  table.value?.fetch()
}
</script>
