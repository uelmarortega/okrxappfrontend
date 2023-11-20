<template>
  <div class="schedule p-[2px]">
    <button ref="calendar-item" class="btn w-full relative block">
      <div class="schedule-title text-left rounded px-1 text-ellipsis whitespace-nowrap overflow-hidden absolute h-full w-full"
        :style="{ border: colors.border, background: colors.background, color: colors.color }">
        {{ schedule.title }}
      </div>
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { Schedule } from '@/types/Schedule/Schedule';
import useSchedule from '@/composables/utils/Schedule/useSchedule';

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
})

// computed
const colors = computed(() => useSchedule().getColors(props.schedule))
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