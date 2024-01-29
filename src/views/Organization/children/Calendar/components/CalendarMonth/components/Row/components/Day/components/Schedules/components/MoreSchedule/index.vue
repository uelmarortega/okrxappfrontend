<template>
  <div class="flex items-center">
    <!-- @vue-ignore -->
    <Popover :referenceProps="{ class: 'grow flex-col flex' }" :schedules="schedules"
      :displayableSchedules="displayableSchedules" :day="day">
      <button ref="show-more" class="show-more-btn block py-0 px-1 text-gray-500">
        + {{ moreCount }} more
      </button>
    </Popover>

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { Schedule } from '@/types/Schedule/Schedule';


// relative components
import Popover from './components/Popover.vue'

const props = defineProps({
  schedules: {
    type: Array as PropType<Schedule[]>,
    required: true
  },
  day: {
    type: Date,
    required: true
  },
  displayableSchedules: {
    type: Array as PropType<Schedule[]>,
    required: true
  }
})

// computed
const moreCount = computed(() => props.schedules.length - props.displayableSchedules.length)
</script>