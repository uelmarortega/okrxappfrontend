<template>
  <div class="border rounded p-3 m-4 px-4 text-right bg-white">
    <div class="grid grid-cols-4 gap-4">
      <div class="col text-left">
        <div class="text-base text-gray-500 mb-2">Leader</div>
        <OneOnOneParticipants :oneOnOne="oneOnOne" :role="'leader'" />
      </div>

      <div class="col text-left">
        <div class="text-base text-gray-500 mb-2">Team Member</div>
        <OneOnOneParticipants :oneOnOne="oneOnOne" :role="'member'" />
      </div>

      <div class="col text-left">
        <div class="text-base text-gray-500 mb-2">Schedule</div>
        <Frequency isDefaultWeekly :oneOnOne="oneOnOne" />
      </div>

      <div class="col text-left">
        <div class="text-base text-gray-500 mb-2">Time Slot</div>
        <p class="whitespace-nowrap" v-if="oneOnOne.schedule">
          <TimeSchedule :time="oneOnOne.schedule" class="ml-1" />
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// atomic components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

// relative components
import OneOnOneParticipants from '../../List/components/OneOnOneParticipants/index.vue'
import Frequency from '../../List/components/Frequency.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

</script>