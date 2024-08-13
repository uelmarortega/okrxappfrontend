<template>
  <!-- <pre>{{ form.start_date }}</pre>
  <pre>{{ form.end_date }}</pre> -->
  <div>
    <ButtonGroup v-model="view" :options="dateOptions" size="sm" />

    <div class="flex items-center gap-x-2 mt-2">
      <div v-tippy="`Return to the current view`" class="mr-1" v-if="!isCurrent" @click.stop="setToToday">
        <Fa :icon="['fal', 'undo']" />
      </div>

      <!-- Conditionally render based on the view -->
      <div v-if="view === 'today'" class="flex items-center gap-x-2">
        <DatePicker id="start_date" :form="form" field="start_date" :format="'MM/dd/yyy'" />
      </div>

      <div v-if="view === 'quarter'" class="flex items-center gap-x-2">
        <ButtonGroup v-model="selectedQuarter" :options="quarterOptions" size="sm" />
      </div>

      <div v-else-if="view === 'month'" class="flex items-center gap-x-2">
        <div class="w-26">
          <Select v-model="selectedMonth" :options="monthOptions" size="sm" />
        </div>
      </div>

      <div v-else-if="view === 'week'" class="flex items-center gap-x-2">
        <div class="w-26">
          <Select v-model="selectedWeek" :options="weekOptions" size="sm" />
        </div>
        <div class="w-26">
          <Select v-model="selectedMonth" :options="monthOptions" size="sm" />
        </div>
      </div>

      <div class="flex items-center gap-x-2" v-if="view != 'today'">
        <div class="w-26">
          <Select v-model="selectedYear" :options="yearOptions" size="sm" />
        </div>
      </div>
    </div>
  </div>
</template>



<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, onMounted } from 'vue';
import {
  getYear, endOfDay, isWithinInterval, getMonth, startOfQuarter, endOfQuarter, format, isSameDay,
  startOfDay, getWeeksInMonth, startOfMonth, endOfMonth, startOfYear, endOfYear, startOfWeek, endOfWeek
} from 'date-fns';
import Cookies from 'js-cookie'

// stores
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting';
import { timerStore } from '@/stores/timer';

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue';
import Select from '@/components/atomic-design/atoms/Select.vue';
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

const props = defineProps({
  form: {
    type: Object,
    default: () => ({})
  },
});

const view = ref('quarter');
const dateOptions = [
  { label: 'Daily', value: 'today' },
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
  { label: 'Quarterly', value: 'quarter' },
  { label: 'Yearly', value: 'year' },
];

const { currentDate, setCurrentDate } = dashboardSettingStore();

const isCurrent = computed(() => {
  const currentDate = timerStore().date;
  const startDate = dashboardSettingStore().currentDate;

  // Ensure endDate is the end of the day for accurate interval checking
  const endDate = endOfDay(startDate);

  // Define today's date
  const today = startOfDay(new Date());

  // Calculate the start and end of the current week
  const weekStart = startOfWeek(today, { weekStartsOn: 0 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 0 });

  // Calculate the start and end of the current quarter, month, and year
  const quarterStart = startOfQuarter(today);
  const quarterEnd = endOfQuarter(today);
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const yearStart = startOfYear(today);
  const yearEnd = endOfYear(today);

  switch (view.value) {
    case 'quarter':
      return isWithinInterval(startDate, { start: quarterStart, end: quarterEnd });

    case 'month':
      return isWithinInterval(startDate, { start: monthStart, end: monthEnd });

    case 'week':
      return isWithinInterval(startDate, { start: weekStart, end: weekEnd });

    case 'year':
      return isWithinInterval(startDate, { start: yearStart, end: yearEnd });

    case 'today':
      // Default check for today
      return isSameDay(timerStore().date, startDate);

    default:
      return isSameDay(timerStore().date, startDate);
  }
});



const selectedYear = ref(currentDate.getFullYear())

const currentQuarter = computed(() => {
  const month = getMonth(currentDate);
  if (month < 3) return 'q1';
  if (month < 6) return 'q2';
  if (month < 9) return 'q3';
  return 'q4';
});

const selectedQuarter = ref(currentQuarter.value);

const selectedMonth = ref(getMonth(currentDate) + 1); // Months are 0-indexed
const selectedWeek = ref(1); // Default to week 1

const quarterOptions = [
  { label: 'Q1', value: 'q1' },
  { label: 'Q2', value: 'q2' },
  { label: 'Q3', value: 'q3' },
  { label: 'Q4', value: 'q4' },
];

const monthOptions = [
  { label: 'January', value: 1 },
  { label: 'February', value: 2 },
  { label: 'March', value: 3 },
  { label: 'April', value: 4 },
  { label: 'May', value: 5 },
  { label: 'June', value: 6 },
  { label: 'July', value: 7 },
  { label: 'August', value: 8 },
  { label: 'September', value: 9 },
  { label: 'October', value: 10 },
  { label: 'November', value: 11 },
  { label: 'December', value: 12 },
];

const weekOptions = computed(() => {
  const weeks = [];
  const weeksInMonth = getWeeksInMonth(new Date(selectedYear.value, selectedMonth.value - 1));
  for (let week = 1; week <= weeksInMonth; week++) {
    weeks.push({ label: `Week ${week}`, value: week });
  }
  return weeks;
});

const yearOptions = computed(() => {
  const currentYear = getYear(new Date());
  const years = [];
  for (let year = currentYear; year >= 2014; year--) {
    years.push({ label: year, value: year });
  }
  return years;
});

function setToToday() {
  const today = startOfDay(new Date());
  const todayMonth = getMonth(today);
  const todayYear = today.getFullYear();
  const currentWeek = Math.ceil(today.getDate() / 7); // Calculate the current week of the month

  let newDate;

  if (view.value === 'quarter') {
    newDate = new Date(todayYear, todayMonth < 3 ? 0 : todayMonth < 6 ? 3 : todayMonth < 9 ? 6 : 9, 1);
    props.form.start_date = format(startOfQuarter(today), 'yyyy-MM-dd');
    props.form.end_date = format(endOfQuarter(today), 'yyyy-MM-dd');

    selectedQuarter.value = todayMonth < 3 ? 'q1' : todayMonth < 6 ? 'q2' : todayMonth < 9 ? 'q3' : 'q4';
  } else if (view.value === 'month') {
    newDate = new Date(todayYear, todayMonth, 1);
    props.form.start_date = format(startOfMonth(today), 'yyyy-MM-dd');
    props.form.end_date = format(endOfMonth(today), 'yyyy-MM-dd');

    selectedMonth.value = todayMonth + 1;
  } else if (view.value === 'week') {
    newDate = today;
    props.form.start_date = format(startOfWeek(today), 'yyyy-MM-dd');
    props.form.end_date = format(endOfWeek(today), 'yyyy-MM-dd');

    selectedWeek.value = currentWeek;

    selectedMonth.value = todayMonth + 1;
  } else if (view.value === 'year') {
    newDate = new Date(todayYear, 0, 1);
    props.form.start_date = format(startOfYear(today), 'yyyy-MM-dd');
    props.form.end_date = format(endOfYear(today), 'yyyy-MM-dd');

    selectedYear.value = todayYear;
  } else {
    newDate = today;

    props.form.start_date = format(today, 'yyyy-MM-dd');
    props.form.end_date = format(today, 'yyyy-MM-dd');
  }

  setCurrentDate(newDate);
}


onMounted(() => {
  const savedOptions = Cookies.get('widget_scoreboards_date')
  if (savedOptions) {
    view.value = savedOptions
  }
})

watch(view, (newView) => {
  const today = new Date();

  if (newView === 'month') {
    selectedMonth.value = today.getMonth() + 1; // Set to current month
  } else if (newView === 'week') {
    const currentWeek = Math.ceil(today.getDate() / 7);
    selectedWeek.value = currentWeek;
  } else if (newView === 'year') {
    selectedYear.value = today.getFullYear(); // Set to current year
  }
});


watch([view, selectedQuarter, selectedYear, selectedMonth, selectedWeek], ([newView, newQuarter, newYear, newMonth, newWeek]) => {
  let newDate;

  switch (newView) {
    case 'quarter':
      newDate = new Date(newYear, newQuarter === 'q1' ? 0 : newQuarter === 'q2' ? 3 : newQuarter === 'q3' ? 6 : 9, 1);
      setCurrentDate(newDate);
      props.form.start_date = format(dashboardSettingStore().startOfQuarter, 'yyyy-MM-dd');
      props.form.end_date = format(dashboardSettingStore().endOfQuarter, 'yyyy-MM-dd');
      break;

    case 'month':
      newDate = new Date(newYear, newMonth - 1, 1);
      setCurrentDate(newDate);
      props.form.start_date = format(dashboardSettingStore().currentMonth, 'yyyy-MM-dd');
      props.form.end_date = format(dashboardSettingStore().endOfMonth, 'yyyy-MM-dd');
      break;

    case 'week':
      newDate = new Date(newYear, newMonth - 1, (newWeek - 1) * 7 + 1);
      setCurrentDate(newDate);
      props.form.start_date = format(dashboardSettingStore().startOfWeek, 'yyyy-MM-dd');
      props.form.end_date = format(dashboardSettingStore().endOfWeek, 'yyyy-MM-dd');
      break;

    case 'year':
      newDate = new Date(newYear, 0, 1);
      setCurrentDate(newDate);
      props.form.start_date = format(dashboardSettingStore().startOfYear, 'yyyy-MM-dd');
      props.form.end_date = format(dashboardSettingStore().endOfYear, 'yyyy-MM-dd');
      break;
  }
}, { immediate: true });

watch(currentDate, (newDate) => {
  selectedYear.value = newDate.getFullYear();
});


watch(() => view.value, (val) => {
  setTimeout(() => {
    Cookies.set('widget_scoreboards_date', val, { expires: 365 })
  }, 100);
}, { deep: true, immediate: true })


</script>