<template>
  <div class="flex mb-2 items-center mb-3">
    <h6 class="font-regular dark:text-black-400">Members</h6>
    <div class="relative flex ml-2">
      <Input v-model="query.search"
        class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
        placeholder="Search Name" :debounce="500" style="width: 240px" />
      <div class="absolute inset-y-0 right-2 flex items-center">
        <Fa :icon="['fal', 'search']" class="text-gray-600 dark:text-black-400" />
      </div>
    </div>

    <div class="ml-auto flex items-center">
      <ButtonGroup v-model="query.status" :options="statusFilter" size="sm" class="mr-3" />
      <Select @update:model-value="handleSort" :options="sortFilter" size="sm" hasAppended />
      <div class="input-group-append">
        <Button color="light" class="rounded-none rounded-r-md py-[0.5rem] dark:!bg-black-600 dark:focus:ring-0"
          @click="switchOrder" size="xs">{{
            query.order_direction
          }}</Button>
      </div>
    </div>
  </div>

  <div class="left-panel w-full px-7" v-if="!isShowRightPanel">
    <PerfectScrollbar class="h-full">
      <Table v-if="!noData" ref="" :query="query" :ajaxUrl="'win_win_reports/members-report'" identifierField="user_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400" v-if="activeView !== 'custom'">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base border-b dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-600" colspan="2">Team
              Member
              Information</th>
            <th class="text-gray-700 text-center font-bold text-base border-b dark:text-black-400 dark:border-b-gray-600" :colspan="tableHeaders.length + 1">
              <div class="py-2">{{ filterInfo }}</div>
            </th>
          </tr>

          <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base w-[350px] dark:text-black-400 dark:border-r-gray-700">Team Member</th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base w-[110px] dark:text-black-400 dark:border-r-gray-700">
              Member Status
            </th>
            <template v-if="activeView !== 'custom'">
              <th class="text-gray-700 text-center font-bold text-base dark:text-black-400" v-for="header in tableHeaders" :key="header">
                <div class="py-2">{{ header }}</div>
              </th>
            </template>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="flex border-r text-base py-2 px-4 dark:border-r-gray-600" :class="{ 'w-[350px]': activeView !== 'custom' }">
            <UserProfile :user="row" />
          </td>
          <td class="text-base border-r py-2 px-12 text-center  dark:border-r-gray-600" :class="{ 'w-[110px]': activeView !== 'custom' }">
            <Status v-if="row.current_organization_user" :status="row.current_organization_user.status" />
          </td>
          <template v-if="activeView !== 'custom'">
            <td class="text-base border-r text-center  dark:border-r-gray-600" v-for="cell in tableBody(row)" :key="cell.value">
              <!-- @vue-ignore -->
              <MatchSession :winWins="row.win_win_reports_member_role" :cellDate="cell" :active-view="activeView"
                :cellHeader="filterInfo" />
            </td>
          </template>
        </template>

      </Table>
    </PerfectScrollbar>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, watchEffect } from 'vue'
import { Button } from 'flowbite-vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

import {
  format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear,
  startOfQuarter, endOfQuarter, isSameMonth
} from 'date-fns';


// store
import { userStore } from '@/stores/user'
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'

//relative components
import UserProfile from '@/views/Organization/children/TeamMembers/children/List/components/Profiles/index.vue'
import MatchSession from './components/Match/index.vue'

const props = defineProps({
  statusQuery: {
    type: String,
    required: true
  },
  usersQuery: {
    type: Array,
    default: () => ([])
  },
  activeView: {
    type: String,
    required: true
  },
})


const isShowRightPanel = ref(false)
const noData = ref(false)
const allowSearch = ref(false)
const emits = defineEmits(['memberStatus'])

const query = ref({
  search: null,
  order_by: null,
  status: 'all',
  ids: null,
  order_direction: 'ASC',
  session_date_range: {
    from: null,
    to: null,
  },
})

const startDate = ref(new Date());
const endDate = ref(new Date());

const filterInfo = computed(() => {
  if (props.activeView === 'week') {
    return (
      format(startOfWeek(winWinReportStore().currentDate), 'dd MMMM') +
      ' - ' +
      format(endOfWeek(winWinReportStore().currentDate), 'dd MMMM yyyy'))
  } else if (props.activeView === 'month') {
    return format(startOfMonth(winWinReportStore().currentDate), 'MMMM yyyy')
  } else if (props.activeView === 'quarter') {
    const quarter = Math.floor((winWinReportStore().currentDate.getMonth() / 3)) + 1;
    const year = winWinReportStore().currentDate.getFullYear();
    return `Q${quarter}, ${year}`;
  } else if (props.activeView === 'year') {
    const year = winWinReportStore().currentDate.getFullYear();
    return year
  } else if (props.activeView === 'all-time') {
    return 'All-Time'
  }
  return '';
});

const sortFilter = computed(() => [
  { label: 'Sort By Field', value: null },
  { label: 'Name', value: 'name' },
  { label: 'Date Added', value: 'created_at' }
])

const tableHeaders = computed(() => {
  if (props.activeView === 'week') {
    const headers = [];
    const currentDate = new Date(startDate.value);
    while (currentDate <= endDate.value) {
      headers.push(currentDate.toDateString());
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return headers;
  } else if (props.activeView === 'month') {
    return ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'];
  } else if (props.activeView === 'year') {
    return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  } else if (props.activeView === 'quarter') {
    const currentDate = new Date(startDate.value);
    const quarter = Math.floor(currentDate.getMonth() / 3);
    const startMonth = quarter * 3;
    return [
      new Date(currentDate.getFullYear(), startMonth, 1).toLocaleString('default', { month: 'short' }),
      new Date(currentDate.getFullYear(), startMonth + 1, 1).toLocaleString('default', { month: 'short' }),
      new Date(currentDate.getFullYear(), startMonth + 2, 1).toLocaleString('default', { month: 'short' }),
    ];
  } else if (props.activeView === 'all-time') {
    return ['From First To Last WIN:WIN Reports']
  }
  return [];
});


// Computed property for generating weeks
const weeks = computed(() => {
  const result = [];
  let currentDate = new Date(startDate.value);

  if (props.activeView === 'week') {
    // Generate weeks for the week view
    while (currentDate <= endDate.value) {
      result.push([new Date(currentDate)]);
      currentDate.setDate(currentDate.getDate() + 7);
    }
  } else if (props.activeView === 'month') {
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

    let startOfWeek = new Date(firstDayOfMonth);
    while (startOfWeek <= lastDayOfMonth) {
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      if (endOfWeek > lastDayOfMonth) {
        endOfWeek.setDate(lastDayOfMonth.getDate());
      }
      result.push([new Date(startOfWeek), new Date(endOfWeek)]);
      startOfWeek.setDate(startOfWeek.getDate() + 7);
    }

  } else if (props.activeView === 'year') {
    // Generate months for the year view
    for (let month = 0; month < 12; month++) {
      const firstDayOfMonth = new Date(currentDate.getFullYear(), month, 1);
      const lastDayOfMonth = new Date(currentDate.getFullYear(), month + 1, 0);
      result.push([new Date(firstDayOfMonth), new Date(lastDayOfMonth)]);
    }
  } else if (props.activeView === 'quarter') {
    for (let quarter = 0; quarter < 4; quarter++) {
      const firstMonthOfQuarter = quarter * 3;
      for (let month = 0; month < 3; month++) {
        const firstDayOfMonth = new Date(currentDate.getFullYear(), firstMonthOfQuarter + month, 1);
        const lastDayOfMonth = new Date(currentDate.getFullYear(), firstMonthOfQuarter + month + 1, 0);
        result.push([new Date(firstDayOfMonth), new Date(lastDayOfMonth)]);
      }
    }
  }

  return result;
});

// tableBody function
const tableBody = (row: any) => {
  if (props.activeView === 'week') {
    const cells: any[] = [];
    var currentDate = new Date(startDate.value);
    while (currentDate <= endDate.value) {
      cells.push({ date: format(currentDate, 'yyyy-MM-dd'), value: row[currentDate.toDateString()] });
      currentDate = new Date(currentDate)
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return cells;

  } else if (props.activeView === 'month') {
    const cells: any[] = [];
    weeks.value.forEach((week, index) => {
      const [startOfWeek, endOfWeek] = week;

      let adjustedEndOfWeek = endOfWeek;

      // Check if the current week is week 5
      if (index === 4) {
        const endOfMonthDate = endOfMonth(startOfWeek);
        // Adjust end date to the end of the month if the endOfWeek is in the next month
        if (!isSameMonth(endOfWeek, startOfWeek)) {
          adjustedEndOfWeek = endOfMonthDate;
        }
      }

      cells.push({
        date: `Week ${index + 1}`,
        value: row[`week${index + 1}`],
        startOfWeek: format(startOfWeek, 'yyyy-MM-dd'),
        endOfWeek: format(adjustedEndOfWeek, 'yyyy-MM-dd')
      });
    });
    return cells;

  } else if (props.activeView === 'quarter') {
    const cells: any[] = [];
    const currentDate = new Date(startDate.value);
    const quarter = Math.floor(currentDate.getMonth() / 3);
    const startMonth = quarter * 3;
    for (let month = 0; month < 3; month++) {
      const firstDayOfMonth = new Date(currentDate.getFullYear(), startMonth + month, 1);
      const lastDayOfMonth = new Date(currentDate.getFullYear(), startMonth + month + 1, 0);
      const monthName = firstDayOfMonth.toLocaleString('default', { month: 'short' });
      cells.push({
        date: monthName,
        value: row[monthName.toLowerCase()],
        startOfMonth: format(firstDayOfMonth, 'yyyy-MM-dd'),
        endOfMonth: format(lastDayOfMonth, 'yyyy-MM-dd')
      });
    }
    return cells;
  }
  else if (props.activeView === 'year') {
    const cells: any[] = [];
    weeks.value.forEach((month) => {
      const [startOfMonth, endOfMonth] = month;
      cells.push({
        date: startOfMonth.toLocaleString('default', { month: 'short' }),
        value: row[startOfMonth.toLocaleString('default', { month: 'short' }).toLowerCase()],
        startOfMonth: format(startOfMonth, 'yyyy-MM-dd'),
        endOfMonth: format(endOfMonth, 'yyyy-MM-dd')
      });
    });
    return cells;

  } else if (props.activeView === 'all-time') {
    return [{ date: 'All Time', value: 'data' }];
  }
  return [];
};

const statusFilter = [
  { label: 'All Team Members', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Deactivated', value: 'deactivated' },
]


function handleWhenLoaded(data: any) {
  allowSearch.value = true
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  userStore().merge(data.data)
}

function handleSort(sort: any) {
  query.value.order_by = sort
}

function switchOrder() {
  query.value.order_direction = query.value.order_direction == 'ASC' ? 'DESC' : 'ASC'
}

watch(
  [query, query.value],
  () => {
    if (!allowSearch.value) {
      query.value.search = null
    }
    emits('memberStatus', query.value.status)
  },
  { immediate: false },
)

watchEffect(() => {
  if (props.statusQuery) {
    query.value.status = props.statusQuery
  }
  if (props.usersQuery) {
    // @ts-ignore
    query.value.ids = props.usersQuery
  }
})

watch([() => props.activeView, () => winWinReportStore().startOfWeek, () => winWinReportStore().currentMonth, () => winWinReportStore().startOfYear, () => winWinReportStore().endOfYear, () => winWinReportStore().startOfQuarter, () => winWinReportStore().endOfQuarter, () => winWinReportStore().currentDate], ([viewValue]) => {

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
      // @ts-ignore
      delete query.value.session_date_range
      return;
  }

  // @ts-ignore
  if (viewValue !== 'custom' && viewValue !== 'all-time') {
    // @ts-ignore
    query.value.session_date_range = JSON.stringify({
      "from": format(fromDate, 'yyyy-MM-dd'),
      "to": format(toDate, 'yyyy-MM-dd')
    });
    startDate.value = fromDate
    endDate.value = toDate
  }
}, { deep: true });




</script>

<style lang="scss" scoped>
.left-panel {
  position: absolute;
  height: 100%;
  left: 0px;
  transition: 200ms ease all;
}

.right-panel {
  position: absolute;
  height: 100%;
  right: 0px;
  transition: 200ms ease all;
}
</style>