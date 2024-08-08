<template>
  <div class="relative">
    <div v-if="isLoadingActivity" class="animate-pulse p-3 mx-auto flex items-center justify-center">
      <div class="mx-auto p-4">
        <span>
          <Spinner size="10" class="inline-block mr-2" />
        </span>
        Loading...
      </div>
    </div>

    <Accordion class="grouped-collapsed mb-3" @collapsed="setContent" :activities="activities"
      v-if="isLoaded && !isLoadingActivity && userActivities.length !== 0">
      <template v-slot:header>

        <table ref="table" class="table-auto w-full">
          <thead class="border-b">
            <tr class="bg-gray-100 text-center th:border-r">
              <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base w-[200px]">
                Employee
              </th>
              <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base w-[130px]">
                Hours Worked
              </th>
              <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base w-[80px]">
                Active
              </th>
              <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base w-[80px]">
                Idle
              </th>
              <th class="px-4 py-2 text-gray-700 text-left  font-bold text-base ">
                Activity
              </th>
              <th class="px-4 py-2 text-gray-700 text-left  font-bold text-base">
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b hover:bg-gray-100 relative">
              <td class="border-b text-base py-2 px-4">
                <OneOnOneParticipants :oneOnOne="oneOnOne" :role="'member'" />
              </td>
              <td class="border-b text-base py-2 px-4">
                <p class="whitespace-nowrap font-semibold">
                  {{ hoursWorked }}
                </p>
              </td>
              <td class="border-b text-base py-2 px-4">
                <p class="whitespace-nowrap font-semibold">
                  {{ activeWorked }}
                </p>
              </td>
              <td class="border-b text-base py-2 px-4">
                <p class="whitespace-nowrap font-semibold">
                  {{ idledTime }}
                </p>
              </td>
              <td class="border-b text-base py-2 px-4 w-[80px]">
                <p class="whitespace-nowrap font-bold" :class="`text-${progression(activityRate, 'perGroup')}`">
                  {{ activityRatePercentage }}
                </p>
              </td>
              <td class="text-base py-2 px-4 flex items-center justify-between">
                <div class="whitespace-nowrap mr-auto">
                  <BarGraph :activities="activities" :item="userActivities[0]" :activityType="'Average'"
                    v-tippy="`${cookieTeramindRange === 'today' || isDateEqualToday ? 'The heatmap may not reflect real-time updates for today.' : ''}`" />
                </div>
                <Fa :icon="['fal', 'chevron-down']" :class="{ 'fa-rotate-180': showContent }"
                  class="ml-3 fa-lg cursor-pointer" />
              </td>
            </tr>
          </tbody>
        </table>
      </template>
      <template v-slot:body>
        <PerfectScrollbar ref="scrollbar" :options="{ wheelPropagation: false }"
          class="w-full max-h-[400px] top-full translate-y-[1px]">

          <div class="py-4">
            <!-- @vue-ignore -->
            <div v-for="(    item, index    ) in      userActivities.slice(1)     " :key="index">
              <table ref="table" class="table-auto w-full">
                <tbody>
                  <tr
                    :class="['hover:bg-gray-50 relative', index === userActivities.slice(1).length - 1 ? '' : 'border-b hover:bg-gray-100']">
                    <td class=" text-base py-2 px-4 w-[200px]">

                      <div class="flex items-center space-x-2 justify-start ml-10">
                        <div class="member">
                          <!-- @vue-ignore -->
                          <UserAvatar :id="member.one_on_one_user_id"
                            class="rounded-full hover:ring-2 hover:ring-green-300" :size="32" :user="user" v-tippy="{
      content: `<span class='capitalize text-sm'>${user.profile?.full_name} </br>(Member) </span>`,
      placement: 'top'
    }" />
                        </div>
                        <div class="date font-semibold text-base"> {{ formatDate(item.agent.timestamp_ex) }}</div>
                      </div>
                    </td>
                    <td class="text-base py-2 px-4 w-[130px]">
                      <p class="whitespace-nowrap font-semibold">
                        {{ useDateFormatter().convertSecondsToHoursWithMinutes(item.worked) }}
                      </p>
                    </td>
                    <td class="text-base py-2 px-4 w-[80px]">
                      <p class="whitespace-nowrap font-semibold">
                        {{ useDateFormatter().convertSecondsToHoursWithMinutes(item.active) }}
                      </p>
                    </td>
                    <td class="text-base py-2 px-4 w-[80px]">
                      <p class="whitespace-nowrap font-semibold">
                        {{ useDateFormatter().convertSecondsToHoursWithMinutes(item.idle) }}
                      </p>
                    </td>
                    <td class="text-base py-2 px-4 w-[80px]">
                      <p class="whitespace-nowrap font-bold" :class="`text-${progression(item.score, 'perDay')}`">
                        {{ userActivities.length == 2 ? activityRatePercentage : activityRatePerDay(item.score) }}
                      </p>
                    </td>
                    <td class="text-base py-2 px-4 flex items-center justify-between">
                      <BarGraph :activities="activities" :item="item" :activityType="'Daily'"
                        v-tippy="`${cookieTeramindRange === 'today' || isDateEqualToday || isDateEqualTodayLoop(item.agent.timestamp_ex) ? 'The heatmap may not reflect real-time updates for today.' : ''}`" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </PerfectScrollbar>
      </template>
    </Accordion>

    <div v-if="isLoaded && userActivities.length === 0" class="text-gray-500 pt-4 flex items-center justify-center">
      <div class="mx-auto p-4">
        No synced heatmap data from Teramind for the selected date range.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, nextTick, watch } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { format, startOfDay, isEqual, parseISO } from 'date-fns'
import { Spinner } from 'flowbite-vue';
import Cookies from 'js-cookie'

// stores
import { userActivityStore } from '@/stores/teramind/user_activity'
import { productivityStore } from '@/stores/teramind/productivity'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// relative components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Accordion from './components/Accordion.vue'
import BarGraph from './components/BarGraph.vue'
import OneOnOneParticipants from '../../../../../List/components/OneOnOneParticipants/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  activities: {
    type: Object,
    required: true
  },
  isLoading: {
    type: Boolean
  }
})

const perDayProductivities = ref(null)
const cookieTeramindRange = ref<string | null>('this-week');
const isLoadingActivity = ref(false)
const showContent = ref(false)
const isLoaded = ref(false)

const today = startOfDay(new Date()); // Normalize today to start of the day

const isSameDateRange = computed(() => {
  const fromDate = startOfDay(parseISO(props.form.from)); // Normalize from date to start of the day
  const toDate = startOfDay(parseISO(props.form.to)); // Normalize to date to start of the day
  return isEqual(fromDate, toDate);
});

const isDateEqualToday = computed(() => {
  const fromDate = startOfDay(parseISO(props.form.from)); // Normalize from date to start of the day
  return isSameDateRange.value && isEqual(fromDate, today);
});


const isDateEqualTodayLoop = (timestamp: number): boolean => {
  const today = startOfDay(new Date());
  const dateFromTimestamp = startOfDay(new Date(timestamp * 1000));
  return isEqual(today, dateFromTimestamp);
};

const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)

const member = computed(() => oneOnOneUsers.value?.find((entry: any) => entry.role === 'member'))
const userProductivities = computed(() => productivityStore().userProductivity)
const user = computed(() =>
  // @ts-ignore
  userStore().entries.find((i: any) => i.user_id == member.value.user_id)
)


const activityRate = computed(() => props.activities.activity)
const activityRatePercentage = computed(() => {
  if (props.activities.activity) {
    return `${props.activities.activity.toFixed(1)}%`
  } else {
    return `${0}%`
  }
}
)
const userActivities = computed(() => userActivityStore().userActivities)
const idledTime = computed(() => useDateFormatter().convertSecondsToHoursWithMinutes(props.activities.idle))
const hoursWorked = computed(() => useDateFormatter().convertSecondsToHoursWithMinutes(props.activities.time_worked))
const activeWorked = computed(() => useDateFormatter().convertSecondsToHoursWithMinutes(props.activities.active))


const formatDate = (timestamp: number) => {

  const date = new Date(timestamp * 1000);
  const formattedDate = format(date, 'dd MMMM yyyy')
  return formattedDate;
};

function progression(productivity: any, type: string) {

  // we based this color code strictly from teramind color guide:: 

  const toleranceFrom = 70;
  const toleranceTo = 10;

  let parsed;
  if (type == 'perDay') {
    parsed = parseFloat(productivity.replace('%', '')).toFixed(1);
  }

  let color = null

  const dataProductivity = type === 'perDay' ? parsed : activityRate.value;

  if (dataProductivity <= toleranceTo) {
    color = 'danger';
  } else if (dataProductivity > toleranceTo && dataProductivity < toleranceFrom) {
    color = 'warning';
  } else if (dataProductivity >= toleranceFrom && dataProductivity <= 100) {
    color = 'success';
  }
  return color
}

function setContent(show: boolean) {
  showContent.value = show
}

function fetchUserActivities() {
  isLoadingActivity.value = true
  userActivityStore().fetchUserActivities({ ...props.form }).then((data: any) => {
    perDayProductivities.value = data
    isLoadingActivity.value = false
    isLoaded.value = true
  }).catch(() => {
    isLoadingActivity.value = false
    isLoaded.value = true
  })
}


function activityRatePerDay(rate: string) {

  let parsed = parseFloat(rate.replace('%', ''));
  if (parsed) {
    return `${parsed.toFixed(1)}%`
  } else {
    return `${0}%`
  }
}

watch(() => userProductivities.value, (newValue) => {
  if (newValue) {
    nextTick(() => {
      fetchUserActivities()

      const teramindRangeType = Cookies.get(`teramind_range_type_id_${props.oneOnOne.one_on_one_id}`);
      cookieTeramindRange.value = teramindRangeType ?? null;
      isLoaded.value = false
    })
  }

}, { immediate: true })
</script>
