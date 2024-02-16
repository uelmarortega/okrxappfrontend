<template>
  <div class="filter-holder flex items-center mb-3 filters text-sm h-[75px]">
    <!-- search -->
    <div class="filter mr-3">
      <FilterSearch :query="query" :filterHeader="'Huddle Name'" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Leadership Coaches'" :filterDefault="'All Leadership Coaches'" :filterCode="'coaches'"
        @checked="filterSelection" />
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
        @checked="filterSelection" staticData />
    </div>

    <div class="ml-auto">
      <DateNavigation :view="view" @customDate="customDateFilter" />
      <ButtonGroup v-model="view" :options="dateOptions" size="sm" />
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
  addWeeks,
  isSameMonth,
  addDays,
} from 'date-fns'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import FilterHolder from '@/components/atomic-design/molecules/Reporting/FilterHolder.vue'
import FilterSearch from '@/components/atomic-design/molecules/Reporting/FilterSearch.vue'
import DateNavigation from './components/DateNavigation.vue'

// stores
import { huddleStore } from '@/stores/huddle/huddle'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

const view = ref('all-time')
const dateOptions = [
  { label: 'All Time', value: 'all-time' },
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
  { label: 'Custom Date', value: 'custom' },
]

// function filterSelection(val: [], code: string) {
//   if (code == 'coaches') {
//     let ids = val.map((i: any) => i.user_id);
//     props.query.leadership_coach_ids = ids
//   } else if (code == 'clients') {
//     let ids = val.map((i: any) => i.organization_id);
//     props.query.client_ids = ids
//   } else if (code == 'departments') {
//     let ids = val.map((i: any) => i.department_id);
//     props.query.department_ids = ids
//   } else if (code == 'frequencies') {
//     let values = val.map((i: any) => i.value);
//     props.query.frequencies = values
//   } else if (code == 'statuses') {
//     let values = val.map((i: any) => i.value)
//     props.query.statuses = values
//   }
// }

function filterSelection(val: any[], code: string) {
  const queryKeysMap: Record<string, string> = {
    'coaches': 'leadership_coach_ids',
    'departments': 'department_ids',
    'clients': 'client_ids',
    'frequencies': 'frequencies',
    'statuses': 'statuses'
  };

  const queryKey = queryKeysMap[code];

  if (queryKey) {
    const idsOrValues = val.map(item => item.hasOwnProperty('user_id') ? item.user_id : item.department_id ?? item.organization_id ?? item.value);
    props.query[queryKey] = idsOrValues;
  }
}


function customDateFilter(value: any) {
  props.query.session_date_range = JSON.stringify({
    "from": value.start_date,
    "to": value.end_date
  })
}


watch([() => view.value, () => huddleStore().startOfWeek, () => huddleStore().currentMonth, () => huddleStore().currentDate], ([viewValue]) => {

  let fromDate, toDate;
  switch (viewValue) {
    case 'week':
      fromDate = huddleStore().startOfWeek;
      toDate = huddleStore().endOfWeek;
      break;
    case 'month':
      fromDate = huddleStore().currentMonth;
      toDate = huddleStore().endOfMonth;
      break;
    case 'custom':
      fromDate = startOfWeek(huddleStore().currentDate, { weekStartsOn: 0 });
      toDate = endOfWeek(huddleStore().currentDate, { weekStartsOn: 0 });
      break;
    default:
      delete props.query.session_date_range
      return;
  }

  props.query.session_date_range = JSON.stringify({
    "from": format(fromDate, 'yyyy-MM-dd'),
    "to": format(toDate, 'yyyy-MM-dd')
  });
}, { deep: true });

</script>