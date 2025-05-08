<template>
  <div class="filter-holder filters text-sm h-[75[x]">
    <div class="flex">
      <div class="ml-auto">
        <DateNavigation :view="view" @customDate="customDateFilter" />
        <div class="flex items-center">
          <div v-tippy="`return to a current ${view}`" class="mr-2" v-if="!isCurrent" @click="setToToday">
            <Fa :icon="['fal', 'undo']" class="dark:text-black-400" />
          </div>
          <ButtonGroup v-model="view" :options="dateOptions" size="sm" />
        </div>
      </div>
    </div>
    <div class="flex items-center mb-3 text-sm h-[75px]">
      <!-- search -->
      <div class="filter mr-3">
        <FilterHolder :filterHeader="'Team Members'" :filterDefault="'All Team Members'" :filterCode="'members'"
          @checked="filterSelection" @member-status="filterMemberStatus" isUserStatus />
      </div>
      <div class="filter mr-3">
        <FilterHolder :filterHeader="'Facilitators'" :filterDefault="'All Leader/Facilitators'"
          :filterCode="'facilitators'" @checked="filterSelection" />
      </div>
      <div class="filter mr-3">
        <FilterHolder :filterHeader="'Clients'" :filterDefault="'All Clients'" :filterCode="'clients'"
          @checked="filterSelection" />
      </div>
      <div class="filter mr-3">
        <FilterHolder :filterHeader="'Coaches'" :filterDefault="'All Leadership Coaches'" :filterCode="'coaches'"
          @checked="filterSelection" />
      </div>
      <div class="filter mr-3">
        <FilterHolder :filterHeader="'Departments'" :filterDefault="'All Departments'" :filterCode="'departments'"
          @checked="filterSelection" />
      </div>
      <div class="filter mr-3">
        <FilterHolder :filterHeader="'Status'" :filterDefault="'All Statuses'" :filterCode="'statuses'"
          :filterModule="'win_win'" @checked="filterSelection" staticData />
      </div>
      <div class="filter mr-3">
        <FilterHolder :filterHeader="'Review Types'" :filterDefault="'All Review Types'" :filterCode="'review_types'"
          @checked="filterSelection" staticData />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watch } from 'vue'
import {
  format,
  startOfWeek,
  endOfWeek,
  startOfQuarter,
  endOfQuarter,
  startOfYear,
  endOfYear,
  startOfMonth,
  endOfMonth,
  isSameDay,
  startOfDay,
} from 'date-fns'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import FilterHolder from '@/components/atomic-design/molecules/Reporting/FilterHolder.vue'

// relative components
import DateNavigation from './components/DateNavigation.vue'

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { timerStore } from '@/stores/timer'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

const view = ref('all-time')
const emits = defineEmits(['viewForChart', 'viewForMemberStatus'])

const isCurrent = computed(() => isSameDay(timerStore().date, winWinReportStore().currentDate))

const dateOptions = [
  { label: 'All Time', value: 'all-time' },
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
  { label: 'Quarterly', value: 'quarter' },
  { label: 'Yearly', value: 'year' },
  { label: 'Custom Date', value: 'custom' },
]

const customDateValue = ref()

interface QueryKeysMap {
  [key: string]: string;
}

function filterSelection(val: any[], code: string) {
  const queryKeysMap: QueryKeysMap = {
    'members': 'user_ids',
    'facilitators': 'facilitator_ids',
    'coaches': 'leadership_coach_ids',
    'clients': 'client_ids',
    'departments': 'department_ids',
    'frequencies': 'frequencies',
    'statuses': 'statuses',
    'review_types': 'review_types',
  };

  const queryKey: string | undefined = queryKeysMap[code];

  if (queryKey) {
    const idsOrValues = val.map(item => {
      if (Object.prototype.hasOwnProperty.call(item, 'user_id')) {
        return item.user_id;
      } else {
        return item.department_id ?? item.organization_id ?? item.value;
      }
    });
    props.query[queryKey] = idsOrValues;
  }
}

function customDateFilter(value: any) {
  customDateValue.value = value

  props.query.review_date_range = JSON.stringify({
    "from": value.start_date,
    "to": value.end_date
  })
}

function filterMemberStatus(value: any) {
  emits("viewForMemberStatus", value)
}

function setToToday() {
  winWinReportStore().setCurrentDate(startOfDay(new Date()))
}

watch([() => view.value, () => winWinReportStore().startOfWeek, () => winWinReportStore().currentMonth,
() => winWinReportStore().startOfYear, () => winWinReportStore().endOfYear, () => winWinReportStore().startOfQuarter,
() => winWinReportStore().endOfQuarter, () => winWinReportStore().currentDate, () => props.query], ([viewValue]) => {

  let fromDate, toDate;

  switch (viewValue) {
    case 'week':
      fromDate = startOfWeek(winWinReportStore().startOfWeek);
      toDate = endOfWeek(winWinReportStore().endOfWeek);
      break;
    case 'month':
      fromDate = startOfMonth(winWinReportStore().currentMonth);
      toDate = endOfMonth(winWinReportStore().currentMonth);
      break;
    case 'quarter':
      fromDate = startOfQuarter(winWinReportStore().startOfQuarter);
      toDate = endOfQuarter(winWinReportStore().endOfQuarter);
      break;
    case 'custom':
      fromDate = startOfWeek(winWinReportStore().currentDate, { weekStartsOn: 0 });
      toDate = endOfWeek(winWinReportStore().currentDate, { weekStartsOn: 0 });
      break;
    case 'year':
      fromDate = startOfYear(winWinReportStore().startOfYear);
      toDate = endOfYear(winWinReportStore().endOfYear);
      break;
    default:
      delete props.query.review_date_range;
      return;
  }

  if (viewValue == 'custom') {
    props.query.review_date_range = JSON.stringify({
      "from": customDateValue.value?.start_date ?? format(fromDate, 'yyyy-MM-dd'),
      "to": customDateValue.value?.end_date ?? format(toDate, 'yyyy-MM-dd')
    });
  } else {
    props.query.review_date_range = JSON.stringify({
      "from": format(fromDate, 'yyyy-MM-dd'),
      "to": format(toDate, 'yyyy-MM-dd')
    });
  }

}, { deep: true });

watch(
  () => view.value,
  () => {
    emits("viewForChart", view.value)
    winWinReportStore().filterView = view.value
  }, { immediate: true })

</script>