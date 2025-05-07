<template>
  <div>
    <v-calendar @dayclick="handleClick" @did-move="handleMove" :attributes="attributes" ref="calendar"
      class="custom-calendar border-none" style="width: 100%" is-expanded :is-dark="isDark"></v-calendar>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { endOfWeek, isSameMonth, startOfWeek } from 'date-fns';
import { computed, onMounted, ref, watch } from 'vue';

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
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
    case 'day':
      return [
        {
          highlight: true,
          dates: retrospectiveStore().currentDate,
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
          dates: { start: retrospectiveStore().startOfWeek, end: retrospectiveStore().endOfWeek },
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

// methods
function handleClick(evt: any) {
  retrospectiveStore().setCurrentDate(evt.date)
}
function handleMove(evt: any) {
  if (!isSameMonth(retrospectiveStore().currentDate, evt[0].monthComps.firstDayOfMonth)) {
    retrospectiveStore().setCurrentDate(evt[0].monthComps.firstDayOfMonth)
  }
}
function setCalendar() {
  if (!isSameMonth(retrospectiveStore().currentDate, calendar.value?.pages[0].monthComps.firstDayOfMonth)) {
    calendar.value?.move({
      month: retrospectiveStore().currentDate.getMonth() + 1,
      year: retrospectiveStore().currentDate.getFullYear()
    })
  }
}

onMounted(() => {
  setCalendar()
})

// watch
watch(() => retrospectiveStore().currentDate, () => {
  setCalendar()
})
</script>

<style lang="scss" scoped>
.custom-calendar {
  border: initial !important;
}
</style>
