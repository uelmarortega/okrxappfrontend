<template>
  <div class="day" :class="isActive ? 'highlight' : ''">
      <div class="bg-white flex border-b dark:bg-black-800 dark:border-b-gray-600">
          <div class="flex px-3 py-2 flex-1">
              <div class="h5 dark:text-black-400" :class="isActive ? 'px-2 rounded bg-primary !text-white' : ''"> {{dateString}} </div>
              <div class="ml-auto text-muted dark:text-black-400"> {{dayString}} </div>
          </div>
          <div v-if="isLastDayOfWeek">
              <button @click="$emit('navigate')" class="next-btn p-2 h-100">
                  <Fa :icon="['fal', 'chevron-right']" class="dark:text-black-400" />
              </button>
          </div>
      </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { endOfWeek, format, isSameDay, isToday } from 'date-fns';
import { computed } from 'vue';

const props = defineProps({
  date: {
    type: Date,
    required: true
  }
})

// computed
const dateString = computed((() => format(props.date, 'd LLL')))
const dayString = computed(() => format(props.date, 'iii'))
const isLastDayOfWeek = computed(() => isSameDay(props.date, endOfWeek(props.date)))
const isActive = computed(() => isToday(props.date))
</script>
<style lang="scss" scoped>
.day {
    flex: 1;
    border-right: 1px dashed #c2c2c2;
    &:last-child {
        border-right: none;
    }

    .next-btn {
        position: relative;
        z-index: 2;
    }

    &.highlight {
        background-color: #edeef4;
    }

    .dark  &.highlight {
      background-color: #1f2937;
    }
}
</style>