<template>
  <div class="filter-holder flex items-center mb-3 filters text-sm h-[75px]">
    <!-- search -->
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Team Members'" :filterDefault="'All Team Members'" :filterCode="'members'"
        @checked="filterSelection" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Leadership Coaches'" :filterDefault="'All Leadership Coaches'"
        :filterCode="'coaches'" @checked="filterSelection" />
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
      <DateNavigation :view="view" @customDate="customDateFilter" :priority="filterPriority" />
      <ButtonGroup v-model="view" :options="dateOptions" size="sm" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, watch } from 'vue'
import {
  format,
  startOfWeek,
  endOfWeek,
} from 'date-fns'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import FilterHolder from '@/components/atomic-design/molecules/Reporting/FilterHolder.vue'

// relative components
import DateNavigation from './components/DateNavigation.vue'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

const view = ref('all-time')
const filterPriority = ref('parent')
const emits = defineEmits(['viewForChart'])

const dateOptions = [
  { label: 'All Time', value: 'all-time' },
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
  { label: 'Custom Date', value: 'custom' },
]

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
    'statuses': 'statuses'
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
  props.query.session_date_range = JSON.stringify({
    "from": value.start_date,
    "to": value.end_date
  })
}

watch([() => view.value, () => oneOnOneStore().startOfWeek, () => oneOnOneStore().currentMonth, () => oneOnOneStore().currentDate, () => props.query], ([viewValue]) => {

  let fromDate, toDate;
  switch (viewValue) {
    case 'week':
      fromDate = oneOnOneStore().startOfWeek;
      toDate = oneOnOneStore().endOfWeek;
      break;
    case 'month':
      fromDate = oneOnOneStore().currentMonth;
      toDate = oneOnOneStore().endOfMonth;
      break;
    case 'custom':
      fromDate = startOfWeek(oneOnOneStore().currentDate, { weekStartsOn: 0 });
      toDate = endOfWeek(oneOnOneStore().currentDate, { weekStartsOn: 0 });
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

watch(
  () => view.value,
  () => {
    emits("viewForChart", view.value)
    oneOnOneStore().filterView = view.value
  }, { immediate: true })

</script>