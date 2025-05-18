<template>
  <div>
    <TopLevel :performances="computedPerformances" :isLoading="isLoading" :is-user-connected="isUserConnected" />

    <div v-if="isUserConnected">

      <div class="flex items-center justify-between whitespace-nowrap my-5">
        <div class="relative mr-3">
          <div class="relative flex">
            <Input v-model="query.keyword"
              class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
              placeholder="Search Session" :debounce="500" style="width: 280px" />
            <div class="absolute inset-y-0 right-2 flex items-center">
              <Fa :icon="['fal', 'search']" class="text-gray-600" />
            </div>
          </div>
        </div>


        <div class="flex items-center space-x-2">
          <label for="date-range" class="text-midnight text-base dark:text-black-400">Date Range:</label>
          <select id="date-range" v-model="selectedRange"
            class="border border-gray-300 bg-white text-midnight text-base rounded-md py-1 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 dark:bg-black-600 dark:text-white dark:focus:ring-0 dark:focus:border-gray-600 dark:border-gray-600">
            <option v-for="option in dateRangeOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </div>

      </div>

      <div class="flex items-center space-x-3">
        <SubLevelStatistic :label="StatisticLabels.Completed" :isLoading="isLoading"
          :performances="computedPerformances" />
        <SubLevelStatistic :label="StatisticLabels.Missed" :isLoading="isLoading"
          :performances="computedPerformances" />
        <SubLevelStatistic :label="StatisticLabels.Attendance" :isLoading="isLoading"
          :performances="computedPerformances" />
        <SubLevelStatistic :label="StatisticLabels.TaskCompletion" :isLoading="isLoading"
          :performances="computedPerformances" />
      </div>

      <div class="relative border border-b-0 my-4 dark:border-gray-700 dark:!border-b-0">
        <PerfectScrollbar class="w-full"
          :class="{ 'pt-2 pr-3 h-[400px]': !isLoading && query.limit != 10 && computedPerformances.session_history.length > 10 }">
          <Table ref="table" :items="computedPerformances.session_history" :identifier-field="'meeting_id'"
            v-if="!isLoading" class="dark:bg-black-900">
            <template v-slot:header>
              <tr class="bg-gray-50 text-left th:border-r dark:bg-black-700 dark:text-black-400">
                <th class="px-4 py-2 text-gray-700  border-r font-bold text-base w-[300px]  dark:text-black-400 dark:border-r-gray-700">
                  Sessions
                </th>
                <th class="px-4 py-2 text-gray-700  border-r font-bold text-base  dark:text-black-400 dark:border-r-gray-700">
                  Session Date
                </th>
                <th style="width: 170px" class="px-4 py-2 text-center text-gray-700  font-bold text-base  dark:text-black-400">
                  Status
                </th>
              </tr>
            </template>

            <template v-slot:body="row">
              <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
                <div class="flex items-center">
                  <div><img class="activity-icon mr-3 w-[24px]" src="/images/powerhour/zoom.svg" /></div>
                  <div>
                    <p class="font-medium text-midnight capitalize">{{ row.channel }}</p>
                    <p class="text-gray-600">{{ row.meeting_id }}</p>
                  </div>
                </div>
              </td>
              <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
                <p class="whitespace-nowrap">
                  {{ row.schedule }}
                </p>
              </td>
              <td class="border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:text-black-400">
                <div class="text-center font-medium capitalize text-sm p-1 rounded"
                  :class="`${getSessionStatus(row.status)}`">{{
                    row.status
                  }}
                </div>
              </td>
            </template>
          </Table>
        </PerfectScrollbar>
        <div v-if="isLoading" class="flex bg-white border-b dark:border-b-gray-600 dark:bg-black-600">
          <div class="mx-auto p-4">
            <Spinner color="purple" size="10" />
          </div>
        </div>
        <div v-else-if="computedPerformances.session_history.length === 0 && !isLoading"
          class="text-center p-8 text-gray-600 text-base border-b bg-white dark:bg-black-700 dark:text-black-400 dark:border-b-gray-700">
          No sessions found
        </div>
      </div>

      <div class="flex justify-end">
        <div class="flex items-center space-x-2">
          <label for="date-range" class="text-midnight text-base dark:text-black-400">Show:</label>
          <select id="date-range" v-model="selectedLimit"
            class="border border-gray-300 bg-white text-midnight text-base rounded-md py-1 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 dark:bg-black-600 dark:text-white dark:focus:ring-0 dark:focus:border-gray-600 dark:border-gray-600">
            <option v-for="option in limitRangeOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <UnableToAccessPowerhour v-else-if="!isUserConnected && !isLoading" />

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, reactive, watch } from 'vue'
import { Spinner } from 'flowbite-vue'
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, format } from "date-fns";

// stores
import { userStore } from '@/stores/user'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { performanceStore } from '@/stores/power_hour/performance'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import { defaultPerformance, type Performance } from '@/types/PowerHour/Performance';

// enums
import Model from '@/enum/modules/Model';
import StatisticLabels from '@/enum/modules/powerhour/StatisticLabels'

// common components
import Table from '@/components/atomic-design/atoms/Table.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

// relative components
import TopLevel from './components/TopLevel.vue'
import SubLevelStatistic from './components/SubLevelStatistic.vue'
import UnableToAccessPowerhour from './components/UnableToAccessPowerhour.vue';


type ActionableData = OneOnOne | WinWinReport

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  actionableType: {
    type: String,
    required: true
  },
})

const isLoading = ref(false)
const performances = ref<Performance | null>(null); // Initially null
const keyword = ref(null)

const dateRangeOptions = [
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
  { label: "This Year", value: "year" },
];

const limitRangeOptions = [
  { label: "Last 5", value: 5 },
  { label: "Last 10", value: 10 },
  { label: "Last 25", value: 25 },
  { label: "Last 50", value: 50 },
];

const selectedRange = ref(dateRangeOptions[0].value);
const selectedLimit = ref(limitRangeOptions[0].value);

const oneOnOneUsers = computed<OneOnOneUser[]>(() => {
  if (props.actionableType === Model.OneOnOne) {
    // 1:1
    return oneOnOneUserStore().entries.filter(
      (entry: OneOnOneUser) => entry.one_on_one_id === props.actionableData?.one_on_one_id
    );
  }
  return []; // Fallback if actionableType is not OneOnOne
});


const memberProfile = computed(() =>
  userStore().entries.find((i: any) => i.user_id == oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id
  )?.profile)

const userId = computed(() => {
  // @ts-ignore
  return props.actionableType === Model.OneOnOne ? memberProfile.value?.user_id : props.actionableData?.user_id;
});


const employmentProfile = computed(() => userStore().entries.find(i => i.user_id == userId.value))

const query = reactive({
  email: employmentProfile?.value?.email,
  keyword: keyword.value,
  start_date: format(startOfWeek(performanceStore().startOfWeek), 'yyyy-MM-dd'),
  end_date: format(endOfWeek(performanceStore().endOfWeek), 'yyyy-MM-dd'),
  workspace_id: 32,
  timezone: -480,
  limit: 10
})

const computedPerformances = computed(() => performances.value ?? defaultPerformance);
const isUserConnected = computed(() => !!performanceStore().userPerformance);

function getSessionStatus(status: string) {
  if (status == 'attended') {
    return 'bg-completed success'
  } else {
    return 'bg-missed danger'
  }
}


function fetch() {
  isLoading.value = true
  performanceStore().fetchUserPerformances({ ...query }).then((data: any) => {
    performances.value = data.data.data || defaultPerformance;

    setTimeout(() => {
      isLoading.value = false
    }, 1000);
  }).catch(() => {
    performances.value = defaultPerformance; // Use default in case of an error
  })
    .finally(() => {
      isLoading.value = false;
    });
}

watch(query, () => {
  fetch();
}, { deep: true });


watch(selectedLimit, (newValue) => {
  query.limit = newValue
}, { deep: true });

watch(selectedRange, (newValue) => {
  let fromDate, toDate;
  const store = performanceStore();

  switch (newValue) {
    case "week":
      fromDate = startOfWeek(store.startOfWeek);
      toDate = endOfWeek(store.endOfWeek);
      break;
    case "month":
      fromDate = startOfMonth(store.currentMonth);
      toDate = endOfMonth(store.currentMonth);
      break;
    case "year":
      fromDate = startOfYear(store.startOfYear);
      toDate = endOfYear(store.endOfYear);
      break;
    default:
      fromDate = startOfWeek(store.startOfWeek);
      toDate = endOfWeek(store.endOfWeek);
      return;
  }

  // Update query with computed dates
  query.start_date = format(fromDate, 'yyyy-MM-dd');
  query.end_date = format(toDate, 'yyyy-MM-dd');
}, { deep: true });

onMounted(() => {
  fetch()
})

</script>

<style lang="scss" scoped>
.bg-completed {
  color: #34D188 !important;
  background-color: #d9fbea;
}

.bg-missed {
  color: #FF4E66 !important;
  background-color: #ffe7e6;
}

.success {
  color: #34D188 !important;
}

.yellow {
  color: #FFA953 !important;
}

.danger {
  color: #FF4E66 !important;
}
</style>