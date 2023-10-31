<template>
  <div>
    <Table :query="query" :ajaxUrl="'tsd_feedbacks'" identifierField="tsd_feedback_id">
      <template v-slot:header>
        <tr class="bg-gray-50 th:border-r">
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">
            Template
          </th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">
            Date Added
          </th>
          <th class="px-4 py-2 text-gray-700 border-r font-bold text-base">
            Actions
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          {{ row.name }}
        </td>
        <td class="border-r border-b text-base text-left py-2 px-4">
          {{ useDateFormatter().formatDate(row.created_at) }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          <Action :tsdFeedback="row" />
        </td>
      </template>
    </Table>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import Action from './components/Action/index.vue'

// state
const query = ref({
  is_template: 1,
})
</script>