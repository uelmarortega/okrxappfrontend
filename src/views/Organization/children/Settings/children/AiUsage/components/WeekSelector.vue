<template>
  <div class="date-navigation flex justify-center items-center py-2 bg-white dark:bg-transparent">
    <button @click="prev">
      <Fa :icon="['fal', 'arrow-left']" class="dark:text-black-400" />
    </button>
    <div class="px-3">
      <Popper trigger="click-to-open">
        <template #trigger>
          <a href="javascript:void(0)" class="cursor-pointer text-primary dark:text-white">
            {{ dateFormatSelected }}
          </a>
        </template>
        <template #default="{}">
          <v-calendar
            @dayclick="handleClick"
            @did-move="handleMove"
            :attributes="attributes"
            ref="calendar"
            class="custom-calendar border-none"
            style="width: 100%"
            is-expanded
            :is-dark="isDark"
          ></v-calendar>
        </template>
      </Popper>
    </div>
    <button @click="next">
      <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400" />
    </button>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, onBeforeMount, onMounted, ref, watch } from 'vue'
import {
  addWeeks,
  endOfWeek,
  format,
  isSameMonth,
  parseISO,
  startOfWeek,
  subWeeks
} from 'date-fns'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue'

// store
import { timerStore } from '@/stores/timer'
import { useThemeStore } from '@/stores/theme/theme';

const props = defineProps({
  filter: {
    type: Object,
    required: true
  }
})

// state
const calendar = ref<any>()
const isDark = computed(() => useThemeStore().theme === "dark");

const dateFormatSelected = computed(() => {
  return (
    format(startOfWeek(props.filter.date), 'dd MMMM') +
    ' - ' +
    format(endOfWeek(props.filter.date), 'dd MMMM yyyy')
  )
})
const attributes = computed(() => {
  return [
    {
      highlight: {
        start: { fillMode: 'light' },
        base: { fillMode: 'light' },
        end: { fillMode: 'light' }
      },
      dates: { start: startOfWeek(props.filter.date), end: endOfWeek(props.filter.date) }
    },
    {
      highlight: {
        start: { color: 'gray', fillMode: 'light' },
        base: { color: 'gray', fillMode: 'light' },
        end: { color: 'gray', fillMode: 'light' }
      },
      dates: { start: startOfWeek(timerStore().date), end: endOfWeek(timerStore().date) }
    },
    {
      highlight: true,
      dates: timerStore().date
    }
  ]
})

// methods
function prev() {
  return props.filter.date = startOfWeek(subWeeks(props.filter.date, 1))
}
function next() {
  return props.filter.date = startOfWeek(addWeeks(props.filter.date, 1))
}
function handleClick(evt: any) {
  props.filter.date = startOfWeek(evt.date)
}
function handleMove(evt: any) {
  if (!isSameMonth(props.filter.date, evt[0].monthComps.firstDayOfMonth)) {
    props.filter.date = evt[0].monthComps.firstDayOfMonth
  }
}
function setCalendar() {
  if (!isSameMonth(props.filter.date, calendar.value?.pages[0].monthComps.firstDayOfMonth)) {
    calendar.value?.move({
      month: props.filter.date.getMonth() + 1,
      year: props.filter.date.getFullYear()
    })
  }
}

onMounted(() => {
  setCalendar()
})
onBeforeMount(() => {
  props.filter.date = typeof props.filter.date == 'object' ? props.filter.date : parseISO(props.filter.date)
})

// watch
watch(() => props.filter.date, () => {
  setCalendar()
})
</script>

<style lang="scss" scoped>
.custom-calendar {
  border: initial !important;
}
</style>