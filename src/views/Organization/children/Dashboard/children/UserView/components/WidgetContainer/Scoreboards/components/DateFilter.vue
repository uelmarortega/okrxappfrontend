<template>
  <div>
    <ButtonGroup v-model="view" :options="dateOptions" size="sm" />

    <div class="flex items-center gap-x-2 mt-2 relative" ref="datepicker">

      <div v-show="!isToday" class="text-gray-500 text-sm text-center cursor-pointer mt-1" @click="setToToday"
        v-tippy="`Return to current ${view}`">
        <Fa :icon="['fal', 'undo']" />
      </div>

      <!-- Conditionally render based on the view -->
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
  getYear, getMonth, format, getWeeksInMonth, startOfWeek, isSameWeek, isSameMonth, isSameYear, isSameQuarter
} from 'date-fns';
import Cookies from 'js-cookie';

// stores
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting';
import { timerStore } from '@/stores/timer'
import { authStore } from '@/stores/auth'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue';
import Select from '@/components/atomic-design/atoms/Select.vue';


const props = defineProps({
  form: {
    type: Object,
    default: () => ({})
  },
});

const datepicker = ref(null)
const view = ref('quarter');
const dateOptions = [
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
  { label: 'Quarterly', value: 'quarter' },
  { label: 'Yearly', value: 'year' },
];

const currentOrganizationId = computed(() => authStore().currentOrganization.organization_id)
const isToday = computed(() => {
  const { currentDate } = dashboardSettingStore();
  const selectedDate = timerStore().date; // Assuming this is the selected date

  switch (view.value) {
    case 'week':
      return isSameWeek(selectedDate, currentDate);
    case 'month':
      return isSameMonth(selectedDate, currentDate);
    case 'quarter':
      return isSameMonth(selectedDate, currentDate) && isSameQuarter(selectedDate, currentDate); // Assuming you have `isSameQuarter`
    case 'year':
      return isSameYear(selectedDate, currentDate);
  }
  return
});


const { currentDate, setCurrentDate } = dashboardSettingStore();
const selectedYear = ref(currentDate.getFullYear());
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

function computeQuarter(date: Date) {
  const month = getMonth(date);
  if (month < 3) return 'q1';
  if (month < 6) return 'q2';
  if (month < 9) return 'q3';
  return 'q4';
}

function computeWeek(date: Date) {
  return Math.ceil(date.getDate() / 7);
}

function setToToday() {
  const { setCurrentDate } = timerStore();
  const { startOfWeek, endOfWeek, currentMonth, endOfMonth, startOfQuarter, endOfQuarter, startOfYear, endOfYear } = dashboardSettingStore();

  switch (view.value) {
    case 'week':
      setCurrentDate(new Date());
      props.form.date_range.from = format(startOfWeek, 'yyyy-MM-dd');
      props.form.date_range.to = format(endOfWeek, 'yyyy-MM-dd');
      selectedWeek.value = computeWeek(currentDate);
      selectedMonth.value = getMonth(currentDate) + 1;
      selectedYear.value = getYear(currentDate);
      break;

    case 'month':
      setCurrentDate(new Date());
      props.form.date_range.from = format(currentMonth, 'yyyy-MM-dd');
      props.form.date_range.to = format(endOfMonth, 'yyyy-MM-dd');
      selectedMonth.value = getMonth(currentDate) + 1;
      selectedYear.value = getYear(currentDate);
      break;

    case 'quarter':
      setCurrentDate(new Date());
      props.form.date_range.from = format(startOfQuarter, 'yyyy-MM-dd');
      props.form.date_range.to = format(endOfQuarter, 'yyyy-MM-dd');
      selectedQuarter.value = computeQuarter(currentDate);
      selectedYear.value = getYear(currentDate);
      break;

    case 'year':
      setCurrentDate(new Date());
      props.form.date_range.from = format(startOfYear, 'yyyy-MM-dd');
      props.form.date_range.to = format(endOfYear, 'yyyy-MM-dd');
      selectedYear.value = getYear(currentDate);
      break;

    default:
      setCurrentDate(new Date());
      props.form.date_range.from = format(currentDate, 'yyyy-MM-dd');
      props.form.date_range.to = format(currentDate, 'yyyy-MM-dd');
      break;
  }
}
onMounted(() => {
  const savedOptions = Cookies.get(`widget_scoreboards_date_${currentOrganizationId.value}`);
  if (savedOptions) {
    view.value = savedOptions;
  }

  const savedRangeFilter = Cookies.get(`widget_scoreboards_date_range_${currentOrganizationId.value}`);
  if (savedRangeFilter) {
    const dateRange = JSON.parse(savedRangeFilter);
    props.form.date_range = dateRange;
    initializeFromDateRange(dateRange);
  }
});

function initializeFromDateRange(dateRange: { from: string, to: string }) {
  const fromDate = new Date(dateRange.from);
  const year = getYear(fromDate);
  const month = getMonth(fromDate) + 1;
  const week = computeWeek(fromDate);

  selectedYear.value = year;
  selectedMonth.value = month;
  selectedQuarter.value = computeQuarter(fromDate);
  selectedWeek.value = week;

  setCurrentDate(fromDate);
}

watch([view, selectedQuarter, selectedYear, selectedMonth, selectedWeek, () => props.form.date_range.from], ([newView, newQuarter, newYear, newMonth, newWeek]) => {
  let newDate;

  switch (newView) {
    case 'quarter':
      newDate = new Date(newYear, newQuarter === 'q1' ? 0 : newQuarter === 'q2' ? 3 : newQuarter === 'q3' ? 6 : 9, 1);
      setCurrentDate(newDate);
      props.form.date_range.from = format(dashboardSettingStore().startOfQuarter, 'yyyy-MM-dd');
      props.form.date_range.to = format(dashboardSettingStore().endOfQuarter, 'yyyy-MM-dd');
      break;

    case 'month':
      newDate = new Date(newYear, newMonth - 1, 1);
      setCurrentDate(newDate);
      props.form.date_range.from = format(dashboardSettingStore().currentMonth, 'yyyy-MM-dd');
      props.form.date_range.to = format(dashboardSettingStore().endOfMonth, 'yyyy-MM-dd');
      break;

    case 'week':
      newDate = startOfWeek(new Date(newYear, newMonth - 1, (newWeek - 1) * 7 + 1));
      setCurrentDate(newDate);
      props.form.date_range.from = format(dashboardSettingStore().startOfWeek, 'yyyy-MM-dd');
      props.form.date_range.to = format(dashboardSettingStore().endOfWeek, 'yyyy-MM-dd');
      break;

    case 'year':
      newDate = new Date(newYear, 0, 1);
      setCurrentDate(newDate);
      props.form.date_range.from = format(dashboardSettingStore().startOfYear, 'yyyy-MM-dd');
      props.form.date_range.to = format(dashboardSettingStore().endOfYear, 'yyyy-MM-dd');
      break;

    default:
      props.form.date_range.from = format(dashboardSettingStore().currentDate, 'yyyy-MM-dd');
      props.form.date_range.to = format(dashboardSettingStore().currentDate, 'yyyy-MM-dd');
      break;
  }
}, { immediate: true });

watch(() => view.value, (val) => {
  setTimeout(() => {
    Cookies.set(`widget_scoreboards_date_${currentOrganizationId.value}`, val, { expires: 365 });
  }, 100);
}, { deep: true, immediate: true });

watch(() => props.form.date_range, (val) => {
  setTimeout(() => {
    Cookies.set(`widget_scoreboards_date_range_${currentOrganizationId.value}`, JSON.stringify(val), { expires: 365 });
  }, 100);
}, { deep: true, immediate: true });

</script>
