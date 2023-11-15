<template>
    <div>
      <p class="mb-1 font-semibold text-[15px]">Previous WIN:WIN Schedule</p>
      <h6 class="mb-2">Completed Reviews</h6>
      <Table
        :items="sample"
        :identifier-field="'id'"
      >
        <template v-slot:header>
          <tr class="bg-gray-50">
            <th class="px-4 py-3 w-[248px] text-gray-700 border-l border-t font-bold text-sm">Status</th>
            <th class="px-4 py-3 w-[248px] text-gray-700  border-t font-bold  text-sm">Date</th>
            <th class="px-4 py-3 w-[248px] text-gray-700  border-t font-bold  text-sm">Title</th>
            <th class="px-4 py-3 w-[248px] text-gray-700  border-t  border-r font-bold text-sm">Facilitator</th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="px-3 py-3 border text-center">
            <div class="capitalize p-1 rounded-md" :class="row.status">
              {{ row.status }}
            </div>    
          </td>
          <td class="px-3 py-3 border text-base">{{format(new Date(row.review_date), 'dd MMMM yyyy')  }}</td>
          <td class="px-3 py-3 border text-base">{{ row.name }}</td>
          <td class="px-3 py-3 border-r text-base flex">
            <UserAvatar :user="row.facilitator" :size="35"  class="w-9 mr-2 items-center"/> 
            <div class="flex flex-col">
              <span class="text-[14px] font-semibold text-gray-700">{{ row.facilitator.profile.full_name }}</span>
              <span class="text-gray-600">{{ Position.extractPositionTitle(row.facilitator) }} </span>
              
            </div>
       
          </td>
        </template>
      </Table>
    </div>
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue'
import { format } from "date-fns";

import { authStore } from '@/stores/auth'

// atom components
import Table from '@/components/atomic-design/atoms/Table.vue'

//common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

//lib
import Position from '@/lib/Position'

const sample = ref([
  {id:1, name:'Angel',status:'completed', review_date: '2022-08-15', facilitator:authStore().user},
  {id:2, name:'Angel', status:'draft', review_date: '2022-09-30', facilitator:authStore().user},
  {id:3, name:'Angel', status:' on-schedule', review_date: '2023-02-15', facilitator:authStore().user},
])


</script>
<style scoped>
.completed{
  color: #0275d8;
  border: 1px solid #0275d8;
  background-color: rgba(21, 96, 246, 0.2);
}
.on-schedule{
  color: #5cb85c;
  border: 1px solid #5cb85c;
  background-color: rgba(52, 209, 136, 0.2);
}
.draft{
  color: #FFA953;
  border: 1px solid #FFA953;
  background-color: rgba(255, 169, 83, 0.2);
}
</style>