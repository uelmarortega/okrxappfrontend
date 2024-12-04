<template>
  <div class="flex items-center text-sm">
    <div>
      <button @click="goPreviousWeek" title="Go to Previous Week" class="btn text-muted mr-1 px-2 btn-sm">
        <Fa :icon="['fas', 'fa-angle-left']" />
      </button>
    </div>
    <!-- <day :day="day" v-for="day in days" :key="day.date" @click.stop="selectDate(day)" /> -->
    <AdvancedDatePicker :form="form" :expanded="false" @applied="fetchWins" />
    <div>
      <button @click="goNextWeek" title="Go to Following Week" class="btn ml-1 text-muted px-2 btn-sm">
        <Fa :icon="['fas', 'fa-angle-right']" />
      </button>
    </div>
  </div>
</template>
<script>
// npm dependencies
import { startOfWeek, addDays, subWeeks, format, parseISO, lastDayOfWeek, addWeeks } from 'date-fns'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'

// local components
import AdvancedDatePicker from './components/AdvancedDatepicker.vue';

export default {
  components: {
    AdvancedDatePicker
  },
  data() {
    return {
      form: new Form({
        from: null,
        to: null,
      }),
    };
  },
  computed: {
    selectedDate() {
      return parseISO(taskPriorityStore().current_date)
    },
    days() {
      var days = [
        { day: 'Monday', label: 'M' },
        { day: 'Tuesday', label: 'T' },
        { day: 'Wednesday', label: 'W' },
        { day: 'Thursday', label: 'T' },
        { day: 'Friday', label: 'F' },
        { day: 'Saturday', label: 'S' },
        { day: 'Sunday', label: 'S' }
      ]

      var start_of_week = startOfWeek(this.selectedDate, { weekStartsOn: 1 })

      return days.map((i, index) => {
        return {
          ...i,
          date: format(addDays(start_of_week, index), 'y-LL-dd')
        }
      })
    }
  },
  methods: {
    selectDate(day) {
      taskPriorityStore().current_date = day.date
    },
    goNextWeek() {
      var date = format(startOfWeek(addWeeks(this.selectedDate, 1), { weekStartsOn: 1 }), 'y-LL-dd')
      taskPriorityStore().current_date = date
    },
    goPreviousWeek() {
      var date = format(
        lastDayOfWeek(subWeeks(this.selectedDate, 1), { weekStartsOn: 1 }),
        'y-LL-dd'
      )
      taskPriorityStore().current_date = date
    },
    fetchWins() {

    }
  }
}
</script>
