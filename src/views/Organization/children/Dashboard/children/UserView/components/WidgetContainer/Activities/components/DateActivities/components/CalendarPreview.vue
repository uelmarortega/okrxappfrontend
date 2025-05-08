<template>
  <div>
    <v-calendar :attributes="attributes" ref="calendar" class="custom-calendar border-none" style="width: 100%"
      is-expanded :is-dark="isDark"></v-calendar>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { endOfWeek, startOfWeek } from 'date-fns';
import { computed, ref } from 'vue';

// stores
import { scheduleStore } from '@/stores/schedule/schedule';
import { timerStore } from '@/stores/timer';
import { useThemeStore } from '@/stores/theme/theme';

const props = defineProps({
  view: {
    type: String,
    required: true
  }
})

// state
const calendar = ref<any>()
const isDark = computed(() => useThemeStore().theme === "dark")

// computed
const attributes = computed(() => {
  switch (props.view) {
    case 'today':
      return [
        {
          highlight: true,
          dates: scheduleStore().currentDate,
        },
        {
          highlight: {
            color: 'gray',
            fillMode: 'light',
          },
          dates: timerStore().date,
        }
      ]
    case 'week':
      return [
        {
          highlight: {
            start: { fillMode: 'light' },
            base: { fillMode: 'light' },
            end: { fillMode: 'light' },
          },
          dates: { start: scheduleStore().startOfWeek, end: scheduleStore().endOfWeek },
        },
        {
          highlight: {
            start: { color: 'gray', fillMode: 'light' },
            base: { color: 'gray', fillMode: 'light' },
            end: { color: 'gray', fillMode: 'light' },
          },
          dates: { start: startOfWeek(timerStore().date), end: endOfWeek(timerStore().date) },
        },
        {
          highlight: true,
          dates: timerStore().date,
        },
      ]
    case 'month':
      return [
        {
          highlight: {
            color: 'gray',
            fillMode: 'light',
          },
          dates: timerStore().date,
        }
      ]
  }
  return
})
</script>

<style lang="scss" scoped>
.custom-calendar {
  border: initial !important;
}
</style>
