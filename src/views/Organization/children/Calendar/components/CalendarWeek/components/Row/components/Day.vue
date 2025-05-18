<template>
  <div class="day flex flex-col dark:!border-r-gray-600">
    <div @click="createSchedule(0)" class="timeslot point-this"
      :class="{ 'bg-[#ffffffab] dark:bg-black-800': isActive }"></div>
    <div @click="createSchedule(1)" class="timeslot point-this"
      :class="{ 'bg-[#ffffffab] dark:bg-black-800': isActive }"></div>
    <Create ref="createRef" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { format, parseISO, addMinutes, isToday } from 'date-fns'
import { computed, ref } from 'vue'

// relative components
import Create from '@/views/Organization/children/Calendar/components/Create/index.vue'

const props = defineProps({
  day: {
    type: Object,
    required: true
  },
  time: {
    type: Object,
    required: true
  }
})

const createRef: any = ref(null)

const isActive = computed(() => isToday(props.day.date))
const timeslots = computed<{
  date: string
  start_time: string
  end_time: string
}[]>(() => {
  var date = parseISO(format(props.day.date, 'yyyy-MM-dd ') + props.time.value)

  return [
    {
      date: format(date, 'yyyy-MM-dd'),
      start_time: format(date, 'HH:mm:ss'),
      end_time: format(addMinutes(date, 30), 'HH:mm:ss'),
    },
    {
      date: format(date, 'yyyy-MM-dd'),
      start_time: format(addMinutes(date, 30), 'HH:mm:ss'),
      end_time: format(addMinutes(date, 60), 'HH:mm:ss'),
    },
  ];

})

function createSchedule(index: any) {
  var timeslot = timeslots.value[index]

  createRef.value?.show({
    start_date: timeslot.date,
    end_date: timeslot.date,
    start_time: timeslot.start_time,
    end_time: timeslot.end_time
  })
}
</script>

<style lang="scss" scoped>
.day {
  position: relative;
  height: 100%;
  width: 100%;
}

.timeslot {
  height: 50%;

  .dark &:hover {
    background: #1f2937;
  }

  &:hover {
    background: #eeeeee;
  }
}
</style>
