<template>
  <div class="mt-3">
    <div class="text-[14px] font-semibold pr-3 text-gray-900 mb-2">Selected Room Info</div>
    <table class="border w-full">
      <tr>
        <td>
          <div class="text-gray-700 font-semibold text-[14px] pt-3 pl-3">Leader</div>
        </td>
        <td>
          <div class="text-gray-700 font-semibold text-[14px] pt-3 pl-3">Team Member</div>
        </td>
        <td width="30%">
          <div class="text-gray-700 font-semibold text-[14px] pt-3 pl-3">Schedule</div>
        </td>
      </tr>
      <tr>
        <td>
          <div class="pl-3 mb-3">
            <OneOnOneParticipants :oneOnOne="oneOnOne" :role="'leader'" />
          </div>
        </td>
        <td>
          <div class="pl-3 mb-3">
            <OneOnOneParticipants :oneOnOne="oneOnOne" :role="'member'" />
          </div>
        </td>
        <td>
          <div class="pl-3 mb-3 flex">
            <Frequency isDefaultWeekly :oneOnOne="oneOnOne" class="mr-1" /> <span class="mr-1">@</span>
            <!-- @vue-ignore -->
            <TimeSchedule :time="oneOnOne.schedule" class="font-bold" />
          </div>
        </td>
      </tr>
    </table>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// relative components
import OneOnOneParticipants from '../../../../../../../List/components/OneOnOneParticipants/index.vue'
import Frequency from '../../../../../../../List/components/Frequency.vue'

// common components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})
</script>