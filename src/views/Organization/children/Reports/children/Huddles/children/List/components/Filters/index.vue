<template>
  <div class="filter-holder filters text-sm h-[75px]">
    <div class="flex">
      <div class="ml-auto">
        <DateNavigation :view="view" @customDate="customDateFilter" />
        <ButtonGroup v-model="view" :options="dateOptions" size="sm" />
      </div>
    </div>

    <div class="flex items-center mb-3 text-sm h-[75px]">
      <!-- search -->
      <div class="filter mr-3">
        <FilterHolder :filterHeader="'Team Members'" :filterDefault="'All Team Members'" :filterCode="'members'"
          :query="query" @checked="filterSelection" @member-status="filterMemberStatus" isUserStatus />
      </div>
      <div class="filter mr-3">
        <FilterSearch :query="query" :filterHeader="'Huddle Name'" />
      </div>
      <div class="filter mr-3">
        <FilterHolder :filterHeader="'Coaches'" :filterDefault="'All Leadership Coaches'" :filterCode="'coaches'"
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
import FilterSearch from '@/components/atomic-design/molecules/Reporting/FilterSearch.vue'

// relative components
import DateNavigation from './components/DateNavigation.vue'

// stores
import { huddleStore } from '@/stores/huddle/huddle'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

const emits = defineEmits(['viewForMemberStatus'])
const view = ref('all-time')
const dateOptions = [
  { label: 'All Time', value: 'all-time' },
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
  { label: 'Custom Date', value: 'custom' },
]

const customDateValue = ref()

function filterSelection(val: any[], code: string) {
  const queryKeysMap: Record<string, string> = {
    'members': 'user_ids',
    'coaches': 'leadership_coach_ids',
    'departments': 'department_ids',
    'clients': 'client_ids',
    'frequencies': 'frequencies',
    'statuses': 'statuses'
  };

  const queryKey = queryKeysMap[code];

  if (queryKey) {
    const idsOrValues = val.map(item => Object.prototype.hasOwnProperty.call(item, 'user_id') ? item.user_id : (item.department_id ?? item.organization_id ?? item.value));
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

watch([() => view.value, () => huddleStore().startOfWeek, () => huddleStore().currentMonth, () => huddleStore().currentDate, () => props.query], ([viewValue]) => {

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

</script>