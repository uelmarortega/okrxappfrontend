<template>
  <div class="day flex flex-col dark:!border-r-gray-600">
    <div @click="createSchedule(0)" class="timeslot point-this"></div>
    <div @click="createSchedule(1)" class="timeslot point-this"></div>
    <Create ref="create" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { format, parseISO, addMinutes } from 'date-fns'
import { computed, ref } from 'vue'

// relative components
import Create from '@/views/Organization/children/Calendar/components/Create/index.vue'

const props = defineProps({
  time: {
    type: Object,
    required: true
  }
})

const create = ref<InstanceType<typeof Create>>()
const timeslots = computed<{
  date: string
  start_time: string
  end_time: string
}[]>(() => {
  var date = parseISO(format(props.time.date, 'yyyy-MM-dd ') + props.time.value)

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
  var timeslot = timeslots.value[index]

  create.value?.show({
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
