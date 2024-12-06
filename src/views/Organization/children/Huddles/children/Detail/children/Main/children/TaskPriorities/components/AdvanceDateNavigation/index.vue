<template>
  <div class="flex items-center text-sm">
    <div>
      <button @click="goPreviousWeek" title="Go to Previous Week" class="btn text-muted mr-1 px-2 btn-sm">
        <Fa :icon="['fas', 'fa-angle-left']" />
      </button>
    </div>
    <!-- <day :day="day" v-for="day in days" :key="day.date" @click.stop="selectDate(day)" /> -->
    <AdvancedDatePicker :form="form" :expanded="false" @applied="fetchRange" />
    <div>
      <button @click="goNextWeek" title="Go to Following Week" class="btn ml-1 text-muted px-2 btn-sm">
        <Fa :icon="['fas', 'fa-angle-right']" />
      </button>
    </div>
  </div>
</template>
<script>
// npm dependencies
import { startOfWeek, endOfWeek, addDays, subWeeks, format, parseISO, addWeeks, isThisWeek } from 'date-fns'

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
    currentDate() {
      return parseISO(taskPriorityStore().current_date)
    },
    previousDate() {
      return parseISO(taskPriorityStore().previous_date)
    },
    // const isThisWeekCheck = computed(() => {
    //   const parsedDate = parseISO(props.date);
    //   return isThisWeek(parsedDate, { weekStartsOn: 1 });
    // });

  },
  methods: {
    selectDate(day) {
      taskPriorityStore().current_date = day.date
    },
    goNextWeek() {
      const today = new Date();
      const nextWeekStart = startOfWeek(addWeeks(this.selectedDate, 1), { weekStartsOn: 1 });
      const formattedDate = format(nextWeekStart, 'yyyy-MM-dd');

      if (isThisWeek(nextWeekStart)) {
        //if fall within week then make current date default
        taskPriorityStore().current_date = format(today, 'yyyy-MM-dd');
      } else {
        //if not then make monday as first date for weekly
        taskPriorityStore().current_date = formattedDate;
      }
    },

    goPreviousWeek() {
      const today = new Date();
      const previousWeekStart = startOfWeek(subWeeks(this.selectedDate, 1), { weekStartsOn: 1 });
      const formattedDate = format(previousWeekStart, 'yyyy-MM-dd');

      if (isThisWeek(previousWeekStart)) {
        //if fall within week then make current date default
        taskPriorityStore().current_date = format(today, 'yyyy-MM-dd');
      } else {
        //if not then make monday as first date for weekly
        taskPriorityStore().current_date = formattedDate;
      }
    },
    fetchRange(date) {
      const formattedDate = format(date, 'yyyy-MM-dd')
      taskPriorityStore().current_date = formattedDate
    },
  }
}
</script>
