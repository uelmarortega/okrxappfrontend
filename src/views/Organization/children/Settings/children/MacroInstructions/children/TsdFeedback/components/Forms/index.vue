<template>
  <div>
    <div class="my-3 flex">
      <div class="dark:text-black-400">Templates</div>

      <div class="ml-auto">
        <Button @click="add"> + Add Form </Button>
      </div>
    </div>

    <Table ref="table" @loaded="handleLoaded" :query="query" :ajaxUrl="'tsd_feedbacks'" identifierField="tsd_feedback_id">
      <template v-slot:header>
        <tr class="bg-gray-50 th:border-r dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Template</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Description</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Date Added</th>
          <th class="px-4 py-2 text-gray-700 font-bold text-base dark:text-black-400 dark:border-r-gray-700">Actions</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <TemplateName :tsd-feedback="row"/>
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <TemplateDescription :tsd-feedback="row"/>
        </td>
        <td class="border-r border-b text-base text-left py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          {{ useDateFormatter().formatDate(row.created_at) }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <Action :tsdFeedback="row" @deleted="handleDeleted" />
        </td>
      </template>
    </Table>
    <CreateModal @created="handleCreated" ref="createModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Button } from 'flowbite-vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import Action from './components/Action/index.vue'
import CreateModal from './components/CreateModal.vue'
import TemplateName from './components/TemplateName.vue'
import TemplateDescription from './components/TemplateDescription.vue'

// state
const table = ref<InstanceType<typeof Table>>()
const createModal = ref<InstanceType<typeof CreateModal>>()
const query = ref({
  is_template: 1
})

// methods
function add() {
  createModal.value?.show()
}
function handleCreated() {
  table.value?.fetch()
}
function handleDeleted() {
  table.value?.fetch()
}
function handleLoaded(data: any) {
  tsdFeedbackStore().merge(data.data)
}
</script>
