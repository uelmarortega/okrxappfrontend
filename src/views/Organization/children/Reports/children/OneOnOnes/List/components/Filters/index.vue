<template>
  <div class="filter-holder flex items-center mb-3 filters text-sm h-[75px]">
    <!-- search -->
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Team Members'" :filterDefault="'All Team Members'" :filterCode="'members'"
        :query="query" @checked="filterSelection" @member-status="filterMemberStatus" isUserStatus />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Coaches'" :filterDefault="'All Leadership Coaches'" :filterCode="'coaches'"
        @checked="filterSelection" @member-status="filterMemberStatus" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Clients'" :filterDefault="'All Clients'" :filterCode="'clients'"
        @checked="filterSelection" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Departments'" :filterDefault="'All Departments'" :filterCode="'departments'"
        @checked="filterSelection" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Frequencies'" :filterDefault="'All Frequencies'" :filterCode="'frequencies'"
        @checked="filterSelection" staticData />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Status'" :filterDefault="'All Statuses'" :filterCode="'statuses'"
        :filterModule="'one_on_one'" @checked="filterSelection" staticData />
    </div>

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
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { timerStore } from '@/stores/timer'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

const view = ref('all-time')
const emits = defineEmits(['viewForChart', 'viewForMemberStatus'])

const isCurrent = computed(() => isSameDay(timerStore().date, oneOnOneStore().currentDate))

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
    'coaches': 'leadership_coach_ids',
    'clients': 'client_ids',
    'departments': 'department_ids',
    'frequencies': 'frequencies',
    'statuses': 'statuses',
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

  props.query.session_date_range = JSON.stringify({
    "from": value.start_date,
    "to": value.end_date
  })
}

function filterMemberStatus(value: any) {
  emits("viewForMemberStatus", value)
}

function setToToday() {
  oneOnOneStore().setCurrentDate(startOfDay(new Date()))
}

watch([() => view.value, () => oneOnOneStore().startOfWeek, () => oneOnOneStore().currentMonth,
() => oneOnOneStore().startOfYear, () => oneOnOneStore().endOfYear, () => oneOnOneStore().startOfQuarter, () => oneOnOneStore().endOfQuarter,
() => oneOnOneStore().currentDate, () => props.query], ([viewValue]) => {

  let fromDate, toDate;

  switch (viewValue) {
    case 'week':
      fromDate = startOfWeek(oneOnOneStore().startOfWeek);
      toDate = endOfWeek(oneOnOneStore().endOfWeek);
      break;
    case 'month':
      fromDate = startOfMonth(oneOnOneStore().currentMonth);
      toDate = endOfMonth(oneOnOneStore().currentMonth);
      break;
    case 'quarter':
      fromDate = startOfQuarter(oneOnOneStore().startOfQuarter);
      toDate = endOfQuarter(oneOnOneStore().endOfQuarter);
      break;
    case 'custom':
      fromDate = startOfWeek(oneOnOneStore().currentDate, { weekStartsOn: 0 });
      toDate = endOfWeek(oneOnOneStore().currentDate, { weekStartsOn: 0 });
      break;
    case 'year':
      fromDate = startOfYear(oneOnOneStore().startOfYear);
      toDate = endOfYear(oneOnOneStore().endOfYear);
      break;
    default:
      delete props.query.session_date_range;
      return;
  }

  if (viewValue == 'custom') {
    props.query.session_date_range = JSON.stringify({
      "from": customDateValue.value?.start_date ?? format(fromDate, 'yyyy-MM-dd'),
      "to": customDateValue.value?.end_date ?? format(toDate, 'yyyy-MM-dd')
    });
  } else {
    props.query.session_date_range = JSON.stringify({
      "from": format(fromDate, 'yyyy-MM-dd'),
      "to": format(toDate, 'yyyy-MM-dd')
    });
  }
}, { deep: true });

watch(
  () => view.value,
  () => {
    emits("viewForChart", view.value)
    oneOnOneStore().filterView = view.value
  }, { immediate: true })

</script>