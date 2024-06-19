<template>
  <div>
    <p class="text-base font-semibold my-2">Previous WIN:WIN Schedule</p>
    <PerfectScrollbar class="h-full">
      <Table ref="table" :query="query" :ajaxUrl="'win_win_reports'" identifierField="win_win_report_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50">
            <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm border-r">Status</th>
            <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm border-r">Date</th>
            <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm border-r">Title</th>
            <th class="px-4 py-3 w-[248px] text-gray-700 font-bold text-sm ">Facilitator</th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="px-3 py-3 text-center text-base border-r">
            <Status :status="row.status" />
          </td>
          <td class="px-3 py-3 border-r border-b text-base">{{ format(new Date(row.schedule.start_date), 'dd MMMM yyyy')
            }}</td>
          <td class="px-3 py-3 border-r botder-b text-base">{{ row.name }}</td>
          <td class="px-3 py-3 text-base flex">
            <div class="relative hover:z-1">
              <UserAvatar :id="row.facilitator_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32"
                :user="row.facilitator" v-tippy="{
        content: `<span class='capitalize text-sm'>${row.facilitator.profile?.full_name} </br>(${row.facilitator.profile?.role ? row.facilitator.profile.role : 'Unassigned'}) </span>`,
        placement: 'top'
      }" />
            </div>
            <div class="flex flex-col ml-3">
              <span class="text-[14px] font-semibold text-gray-700">{{ row.facilitator.profile.full_name }}</span>
              <span class="text-gray-600">{{ Position.extractPositionTitle(row.facilitator) }} </span>

            </div>

          </td>
        </template>
      </Table>
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, computed } from "vue";
import { format } from "date-fns";
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

//common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'

//lib
import Position from '@/lib/Position'

//store
import { winWinReportStore } from "@/stores/win_win/win_win_report";

//type
import type { User } from '@/types/User/User'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    required: true
  }
})

const noData = ref(false)

const userId = computed(() => {
  return props.current_member.user_id
})

const query = ref({
  status: 'completed',
  user_id: userId.value,
  eager_loads: ['schedule', 'facilitator.profile'],
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  winWinReportStore().merge(data.data)
}

</script>
<style scoped>
.completed {
  color: #0275d8;
  border: 1px solid #0275d8;
  background-color: rgba(21, 96, 246, 0.2);
}

.on-schedule {
  color: #5cb85c;
  border: 1px solid #5cb85c;
  background-color: rgba(52, 209, 136, 0.2);
}

.draft {
  color: #FFA953;
  border: 1px solid #FFA953;
  background-color: rgba(255, 169, 83, 0.2);
}
</style>