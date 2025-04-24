<template>
  <div class="relative h-[50px] bg-gray-100 dark:bg-black-600" v-tippy="{ content: `
    <div><span class='text-white'>Present:</span> <span class='${textColor}'>${huddle.present_attendances_count}</span></div>
    <div><span class='text-white'>Absent:</span> <span class='text-danger'>${huddle.absent_attendances_count}</span></div>
    <div><span class='text-white'>Sick Leave:</span> ${huddle.sick_leave_attendances_count}</span></div>
    <div><span class='text-white'>Vacation Leave:</span> ${huddle.vacation_leave_attendances_count}</span></div>
  ` }">
    <div class="absolute left-0 h-full" :class="bgColor" :style="{ width: `${attendanceRate}%` }"></div>

    <span v-if="attendanceRate" class="absolute-center">
      <b :class="textColor">
        {{ attendanceRate + '%' }}
      </b>
    </span>
    <span v-else class="text-xs text-muted absolute-center dark:text-black-400">
      No Data
    </span>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
})

// computed
const attendanceRate = computed(() => {
  if (props.huddle.present_attendances_count != null && props.huddle.absent_attendances_count != null) {
    var attendance_rate = (props.huddle.present_attendances_count / (props.huddle.present_attendances_count + props.huddle.absent_attendances_count)) * 100
    return Math.round((attendance_rate + Number.EPSILON) * 100) / 100
  }
  return 0
})
const textColor = computed(() => {
  if (attendanceRate.value == 100) {
    return 'text-success'
  } else if (attendanceRate.value > 70) {
    return 'text-warning'
  } else if (attendanceRate.value > 0) {
    return 'text-danger'
  }
  return
})
const bgColor = computed(() => {
  if (attendanceRate.value == 100) {
    return 'bg-success/30'
  } else if (attendanceRate.value > 70) {
    return 'bg-warning/30'
  } else if (attendanceRate.value > 0) {
    return 'bg-danger/30'
  }
  return
})
</script>