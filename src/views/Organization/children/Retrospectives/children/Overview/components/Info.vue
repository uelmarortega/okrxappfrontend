<template>

  <div class="grid grid-cols-12">
    <div class="w-full col-span-4">

      <div class="border rounded p-3 m-4 px-4 bg-white">
        <div class="md:flex items-center justify-between">
          <div class="progress-row md:pl-5 sm:mb-2">
            <div class="text-md font-semibold">All Time</div>
            <div class="text-md font-semibold">Completion Rate</div>
          </div>

          <div class="flex flex-col items-center">
            <div class="relative !w-[8rem] !h-[8rem]">
              <!--  -->
            </div>
            <div class="md:flex gap-4">
              <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full bg-[#2d8fff] text-sm" />
                <span class="text-sm">Conducted</span>
                <!-- <span class="font-semibold">{{ data.conducted_sessions_count }}</span> -->
              </div>
              <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full bg-[#ff4e66]" />
                <span class="text-sm">Missed</span>
                <!-- <span class="font-semibold">{{ data.missed_sessions_count }}</span> -->
              </div>
              <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full bg-gray-300" />
                <span class="text-sm">Pending</span>
                <!-- <span class="font-semibold">{{ data.pending_sessions_count }}</span> -->
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
    <div class="w-full col-span-8">
      <div class="border rounded p-6 m-4 px-5 ml-0 text-right bg-white">

        <div class="!text-left text-md font-semibold mb-5 mt-1">Meeting Details</div>

        <div class="md:grid grid-cols-4 gap-4 mb-1">
          <div class="col text-left sm:mb-2">
            <div class="text-base text-gray-500 mb-2">Participants</div>
          </div>
          <div class="col text-left sm:mb-2">
            <div class="text-base text-gray-500 mb-2">Schedule</div>
            <!--  -->
          </div>

          <div class="col text-left sm:mb-2">
            <div class="text-base text-gray-500 mb-2">Time Slot</div>
            <p class="whitespace-nowrap" v-if="schedule">
              <TimeSchedule :time="schedule" />
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

// stores
import { scheduleStore } from '@/stores/schedule/schedule';

// enums
import Model from '@/enum/modules/Model';

// atomic components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

// relative components


const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  color: {
    type: String,
  },
})

// computed
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_id == props.retrospective.retrospective_id && i.scheduleable_type == Model.Retrospective))

</script>


<style lang="scss" scoped>
.progress-row {

  .success {
    color: #34D188 !important;
  }

  .yellow {
    color: #FFA953 !important;
  }

  .danger {
    color: #FF4E66 !important;
  }
}
</style>
