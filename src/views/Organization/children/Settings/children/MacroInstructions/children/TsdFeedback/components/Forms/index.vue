<template>
  <div>
    <div class="my-3 flex">
      <div>Templates</div>

      <div class="ml-auto">
        <Button @click="add"> + Add Form </Button>
      </div>
    </div>

    <Table ref="table" @loaded="handleLoaded" :query="query" :ajaxUrl="'tsd_feedbacks'" identifierField="tsd_feedback_id">
      <template v-slot:header>
        <tr class="bg-gray-50 th:border-r">
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">Template</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">Description</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">Date Added</th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">Actions</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          <TemplateName :tsd-feedback="row"/>
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          <TemplateDescription :tsd-feedback="row"/>
        </td>
        <td class="border-r border-b text-base text-left py-2 px-4">
          {{ useDateFormatter().formatDate(row.created_at) }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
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
