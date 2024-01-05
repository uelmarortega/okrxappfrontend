<template>
  <div class="schedule p-[2px]">
    <Popover :referenceProps="{ class: 'grow flex-col flex' }" :schedule="schedule" :date="currentDate">
      <button ref="calendar-item" class="btn w-full relative block">
        <div
          class="schedule-title text-left rounded px-1 text-ellipsis whitespace-nowrap overflow-hidden absolute h-full w-full"
          :style="{ border: colors.border, background: colors.background, color: colors.color }">
          {{ schedule.title }}
        </div>

      </button>
    </Popover>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { format } from 'date-fns';

// types
import type { Schedule } from '@/types/Schedule/Schedule';
import useSchedule from '@/composables/utils/Schedule/useSchedule';

// stores
import { scheduleStore } from '@/stores/schedule/schedule';

// relative components
import Popover from '@/views/Organization/children/Calendar/components/CalendarDay/components/CalendarItems/components/CalendarItem/components/Popover/index.vue'

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
  day: {
    type: Date,
    required: true
  }
})

// computed
const colors = computed(() => useSchedule().getColors(props.schedule, format(props.day, 'yyyy-MM-dd')))
const currentDate = computed(() => props.day || scheduleStore().currentDate)
</script>
<style lang="scss" scoped>
.schedule {
  .btn {
    font-size: inherit;
    height: 25px;

    .schedule-title {
      top: 0px;
    }
  }
}
</style>