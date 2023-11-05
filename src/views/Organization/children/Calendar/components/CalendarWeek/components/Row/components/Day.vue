<template>
  <div class="day flex flex-col">
    <div @click="createSchedule(0)" class="timeslot point-this"></div>
    <div @click="createSchedule(1)" class="timeslot point-this"></div>
    <Create ref="create" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { format, parseISO, addMinutes } from 'date-fns'
import { computed, nextTick, ref } from 'vue'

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

const create: any = ref(null)
const timeslots = computed(() => {
  var date = parseISO(format(props.day.date, 'yyyy-MM-dd ') + props.time.value)

  return [
    {
      date: format(date, 'yyyy-MM-dd'),
      start_time: format(date, 'HH:mm:ss'),
      end_time: format(addMinutes(date, 30), 'HH:mm:ss')
    },
    {
      date: format(date, 'yyyy-MM-dd'),
      start_time: format(addMinutes(date, 30), 'HH:mm:ss'),
      end_time: format(addMinutes(date, 60), 'HH:mm:ss')
    }
  ]
})

function createSchedule(index: any) {
  create.value.show()

  // @ts-ignore
  var timeslot = timeslots[index]

  nextTick(() => {
    create.value.form.start_date = timeslot.date
    create.value.form.end_date = timeslot.date
    create.value.form.start_time = timeslot.start_time
    create.value.form.end_time = timeslot.end_time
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

  &:hover {
    background: #eeeeee;
  }
}
</style>
