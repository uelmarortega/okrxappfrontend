<template>
  <div class="filter-holder flex items-center mb-3 filters text-sm h-[75px]">
    <!-- search -->
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Team Members'" :filterDefault="'All Team Members'" :filterCode="'members'"
        @checked="filterSelection" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Facilitators'" :filterDefault="'All Leader/Facilitators'"
        :filterCode="'facilitators'" @checked="filterSelection" />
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
        :filterModule="'retro'" @checked="filterSelection" staticData />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Formats'" :filterDefault="'All Retrospective Formats'" :filterCode="'formats'"
        @checked="filterSelection" staticData />
    </div>

    <div class="ml-auto">
      <DateNavigation :view="view" @customDate="customDateFilter" />
      <div class="flex items-center">
        <div v-tippy="`return to a current ${view}`" class="mr-2" v-if="!isCurrent" @click="setToToday">
          <Fa :icon="['fal', 'undo']" class="dark:text-black-400"/>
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
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { timerStore } from '@/stores/timer'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

const view = ref('all-time')
const emits = defineEmits(['viewForChart'])

const isCurrent = computed(() => isSameDay(timerStore().date, retrospectiveStore().currentDate))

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
    'departments': 'department_ids',
    'statuses': 'statuses',
    'formats': 'formats'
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

function setToToday() {
  retrospectiveStore().setCurrentDate(startOfDay(new Date()))
}

watch([() => view.value, () => retrospectiveStore().startOfWeek, () => retrospectiveStore().currentMonth,
() => retrospectiveStore().startOfYear, () => retrospectiveStore().endOfYear, () => retrospectiveStore().startOfQuarter,
() => retrospectiveStore().endOfQuarter, () => retrospectiveStore().currentDate, () => props.query], ([viewValue]) => {

  let fromDate, toDate;

  switch (viewValue) {
    case 'week':
      fromDate = startOfWeek(retrospectiveStore().startOfWeek);
      toDate = endOfWeek(retrospectiveStore().endOfWeek);
      break;
    case 'month':
      fromDate = startOfMonth(retrospectiveStore().currentMonth);
      toDate = endOfMonth(retrospectiveStore().currentMonth);
      break;
    case 'quarter':
      fromDate = startOfQuarter(retrospectiveStore().startOfQuarter);
      toDate = endOfQuarter(retrospectiveStore().endOfQuarter);
      break;
    case 'custom':
      fromDate = startOfWeek(retrospectiveStore().currentDate, { weekStartsOn: 0 });
      toDate = endOfWeek(retrospectiveStore().currentDate, { weekStartsOn: 0 });
      break;
    case 'year':
      fromDate = startOfYear(retrospectiveStore().startOfYear);
      toDate = endOfYear(retrospectiveStore().endOfYear);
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
    retrospectiveStore().filterView = view.value
  }, { immediate: true })

</script>