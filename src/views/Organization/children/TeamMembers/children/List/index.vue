<template>
  <div class="p-3">
    <Table
      v-if="!noData"
      ref=""
      :query="query"
      :ajaxUrl="'users'"
      identifierField="user_id"
      @initialLoaded="handleWhenLoaded"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">Name</th>
          <th class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">Position</th>
          <th
            style="width: 200px"
            class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base whitespace-nowrap"
          >
            Number of Huddles
          </th>
          <th
            style="width: 190px"
            class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base"
          >
            Overall Attendance Rate
          </th>
          <th
            style="width: 140px"
            class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base"
          >
            Total Active Tasks
          </th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base"
          >
            Status
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          <router-link :to="{ name: 'member', params: { member_id: row.user_id } }">
            {{ row }}
          </router-link>
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Position</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Number of huddles</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Overall Attendance Rate</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Total Active Tasks</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">Status</td>
      </template>
    </Table>
    <div v-else class="grow mb-20 flex flex-col justify-center items-center">
      <p class="text-center text-lg font-semibold">No Users Available.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

const noData = ref(false)
const query = computed(() => {
  return {
    eager_loads: [
          "profile",
         // "todaysHuddleReports",
          "currentOrganizationUser",
        ],
        eager_load_counts: ["activeAssignedTasks", "huddles"],
        related: true,
        status: 'all',
        search: ''
  }
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}
</script>
