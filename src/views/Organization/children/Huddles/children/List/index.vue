<template>
  <div class="p-3">
    <p class="font-semibold text-[20px]">Huddles</p>
    <p class="text-base text-gray-600 mb-5">
      Huddles are a great way to keep your team in sync. You can create a huddle for your team and invite your team.
    </p>
    <div class="flex mb-3">
      <div class="ml-auto flex border border-gray-500 rounded w-[300px]">
        <input class="w-full rounded p-2 text-sm" type="text" placeholder="Search">
        <button class="w-auto flex justify-end items-center text-blue-500 p-2 hover:text-blue-400">
          <Fa :icon="['fal', 'fa-search']" />
        </button>
      </div>
    </div>
    <Table v-if="!noData" ref="jobPostTable" :query="query" :ajaxUrl="'huddles'" identifierField="huddle_id"
      @initialLoaded="handleWhenLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">
            Huddle Name
          </th>
          <th class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">
            Department
          </th>
          <th style="width: 200px"
            class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base whitespace-nowrap">
            Team
          </th>
          <th style="width: 190px" class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">
            Client
          </th>
          <th style="width: 140px" class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">
            Team Members
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-left border-r font-normal text-base">
            Frequency
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-left font-normal text-base">
            Time
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-left font-normal text-base">
            Attendance
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-left font-normal text-base">
            Created At
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          <router-link :to="{ name: 'huddle', params: { huddle_id: row.huddle_id } }">
            {{ row.name }}
          </router-link>
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          Department
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          {{ row.team_name }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          Client
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          Team
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          Frequency
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          Time
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          Attendance
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          {{ useDateFormatter().formatDate(row.created_at) }}
        </td>
      </template>
    </Table>
    <div v-else class="grow mb-20 flex flex-col justify-center items-center">
      <p class="text-center text-lg font-semibold">No Job Posts available.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from "vue";

// composables
import { useDateFormatter } from "@/composables/utils/useDateFormatter";

// common components
import Table from "@/components/atomic-design/molecules/Table.vue";

const noData = ref(false);
const query = computed(() => {
  return {
    // order_by: "drop huddles table",
  }
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true;
  }
}
</script>