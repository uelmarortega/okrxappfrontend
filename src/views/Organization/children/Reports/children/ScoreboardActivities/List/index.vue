<template>
  <div class="h-full">
    <div class="p-3 page-report">
      <div class="flex items-center mb-4 relative z-2">
        <h5 class="page-title mr-3 flex mt-1  dark:text-white">
          Scoreboard Activity Overview
        </h5>
      </div>
      <div class="relative z-2">
        <Filters :query="query" @viewForScoreboardTypes="viewForScoreboardTypes"
          @view-for-scoreboard-levels="viewForScoreboardLevels" />
      </div>

      <div>
        <div class="content">
          <div class="pt-0">
            <div class="flex mb-2 items-center mb-3">
              <h6 class="font-regular mr-auto dark:text-black-400">Scoreboard Activity</h6>
              <div class="flex items-center">

                <div class="relative flex mr-2">
                  <Input v-model="query.search"
                    class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7 dark:!border-gray-600"
                    placeholder="Search Scoreboard Name" :debounce="500" style="width: 300px" />
                  <div class="absolute inset-y-0 right-2 flex items-center">
                    <Fa :icon="['fal', 'search']" class="text-gray-600 dark:text-black-400" />
                  </div>
                </div>

                <Select @update:model-value="handleSort" :options="sortFilter" size="sm" hasAppended />
                <div class="input-group-append">
                  <Button color="light" class="rounded-none rounded-r-md py-[0.5rem] dark:!bg-black-600 dark:focus:ring-0"
                    @click="switchOrder" size="xs">{{
                      query.order_direction
                    }}</Button>
                </div>
              </div>
            </div>

            <!-- special cases for tables with side panel -->
            <div class="left-panel w-full px-7" v-if="!isShowRightPanel">
              <Table v-if="!noData" ref="table" :query="dynamicQuery" :ajaxUrl="'okrxs'" identifierField="okrx_id"
                @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded" :tableClass="'reports-table'"
                id="printableTable">
                <template v-slot:header>
                  <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Scoreboard Name
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                      v-if="query.okrxable_type == 'huddle'">
                      Huddle Name
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Type
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
                      Team Member/Team</th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
                      Last Created/Updated
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Updated Details
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Progress
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Action
                    </th>
                  </tr>
                </template>

                <template v-slot:body="row">
                  <td class="border-r border-b text-base py-2 px-4 w-[500px] dark:border-b-gray-700 dark:border-r-gray-700 dark:text-white" @click="toggleView(row)">
                    {{ getScoreboardName(row) }}
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700 dark:text-white" @click="toggleView(row)"
                    v-if="query.okrxable_type == 'huddle'">
                    {{ getHuddleName(row) }}
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400" @click="toggleView(row)">
                    {{ getScoreboardType(row) }}
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 w-[350px] dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                    <div v-if="query.okrxable_type == 'huddle' && row.okrxable?.limited_huddle_users">
                      <Members :huddle="row.okrxable" />
                    </div>
                    <div class="flex items-center" v-else-if="query.okrxable_type == 'user' && row?.okrxable">
                      <UserAvatar :user="row.okrxable" />
                      <div class="ml-2">
                        <div class="dark:text-white">{{ row.okrxable?.profile?.full_name }}</div>
                        <div class="text-gray-500 dark:text-black-400">{{ row.okrxable?.profile?.role ||
                          'Unassigned' }}
                        </div>
                      </div>
                    </div>
                    <div v-else class="text-base text-gray-500 dark:text-black-400">
                      No Team/Individual Assigned
                    </div>
                  </td>
                  <td class="border-r border-b text-center text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                    <p class="whitespace-nowrap dark:text-black-400" v-if="row?.latest_activity">
                      {{ useDateFormatter().formatDate(row?.latest_activity?.updated_at, 'MMMM dd, yyyy') }}
                    </p>
                    <p class="whitespace-nowrap dark:text-black-400" v-else>
                      {{ useDateFormatter().formatDate(row.created_at, 'MMMM dd, yyyy') }}
                    </p>
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                    <div v-if="row?.latest_activity">
                      <ActivityLogs :subject-type="Model.Okrx" :subject-id="row.okrx_id"
                        :latest-activity="row?.latest_activity" isLatestOnlyDisplay />
                    </div>
                    <div v-else class="text-base text-gray-500 text-center dark:text-black-400">
                      No latest Activity Log
                    </div>
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 text-center font-bold dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                    <Progress :okrx="row" />
                  </td>
                  <td class="border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)">
                    <button @click="toggleView(row)"
                      class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
                      View
                      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
                    </button>
                  </td>
                </template>
              </Table>
              <div v-else class="grow mb-20 flex flex-col justify-center items-center">
                <p class="text-center text-lg font-semibold">No Scoreboard Activities available.</p>
              </div>
            </div>
            <PerfectScrollbar class="left-panel pl-7" id="#left-panel" :style="`width: ${mainContentWidth + 'px'}`"
              v-else>

              <Table ref="table" :query="dynamicQuery" :ajaxUrl="'okrxs'" identifierField="okrx_id"
                @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded" :tableClass="'reports-table'"
                id="printableTable">
                <template v-slot:header>
                  <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Scoreboard Name
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700"
                      v-if="query.okrxable_type == 'huddle'">
                      Huddle Name
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Type
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
                      Team Member/Team</th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap dark:text-black-400 dark:border-r-gray-700">
                      Last Created/Updated
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Updated Details
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Progress
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                      Action
                    </th>
                  </tr>
                </template>

                <template v-slot:body="row">
                  <td class="border-r border-b text-base py-2 px-4 w-[500px] dark:border-b-gray-700 dark:border-r-gray-700 dark:text-white" @click="toggleView(row)"
                    :class="row.okrx_id == route?.params?.okrx_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                    {{ getScoreboardName(row) }}
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700 dark:text-white" @click="toggleView(row)"
                    :class="row.okrx_id == route?.params?.okrx_id ? 'bg-blue-50 dark:bg-black-800' : ''"
                    v-if="query.okrxable_type == 'huddle'">
                    {{ getHuddleName(row) }}
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                    :class="row.okrx_id == route?.params?.okrx_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                    {{ getScoreboardType(row) }}
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 w-[350px] dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                    :class="row.okrx_id == route?.params?.okrx_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                    <div v-if="query.okrxable_type == 'huddle' && row.okrxable?.limited_huddle_users">
                      <Members :huddle="row.okrxable" />
                    </div>
                    <div class="flex items-center" v-else-if="query.okrxable_type == 'user' && row?.okrxable">
                      <UserAvatar :user="row.okrxable" />
                      <div class="ml-2">
                        <div class="dark:text-white">{{ row.okrxable.profile?.full_name }}</div>
                        <div class="text-gray-500 dark:text-black-400">{{ row.okrxable?.profile?.role ||
                          'Unassigned' }}
                        </div>
                      </div>
                    </div>
                    <div v-else class="text-base text-gray-500">
                      No Team/Individual Assigned
                    </div>
                  </td>
                  <td class="border-r border-b text-center text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                    :class="row.okrx_id == route?.params?.okrx_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                    <p class="whitespace-nowrap" v-if="row?.latest_activity">
                      {{ useDateFormatter().formatDate(row?.latest_activity?.updated_at, 'MMMM dd, yyyy') }}
                    </p>
                    <p class="whitespace-nowrap" v-else>
                      {{ useDateFormatter().formatDate(row.created_at, 'MMMM dd, yyyy') }}
                    </p>
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                    :class="row.okrx_id == route?.params?.okrx_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                    <div v-if="row?.latest_activity">
                      <ActivityLogs :subject-type="Model.Okrx" :subject-id="row.okrx_id"
                        :latest-activity="row?.latest_activity" isLatestOnlyDisplay />
                    </div>
                    <div v-else class="text-base text-gray-500 text-center">
                      No latest Activity Log
                    </div>
                  </td>
                  <td class="border-r border-b text-base py-2 px-4 text-center font-bold dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                    :class="row.okrx_id == route?.params?.okrx_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                    <Progress :okrx="row" />
                  </td>
                  <td class="border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700" @click="toggleView(row)"
                    :class="row.okrx_id == route?.params?.okrx_id ? 'bg-blue-50 dark:bg-black-800' : ''">
                    <button @click="toggleView(row)"
                      class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
                      View
                      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
                    </button>
                  </td>
                </template>
              </Table>

            </PerfectScrollbar>


            <PerfectScrollbar class="right-panel bg-white dark:bg-black-900"
              :class="{ 'border-r border-l border-t mr-7 dark:border-r-gray-600 dark:border-t-gray-600 dark:border-l-gray-600': isShowRightPanel }"
              :style="`left: ${isShowRightPanel ? mainContentWidth + 'px' : '100%'};`">
              <div class="px-4 py-3">
                <div class="flex header items-center mb-5">
                  <h6 class="font-regular dark:text-white">{{ query.okrxable_type == 'user' ? 'User' : 'Team' }} Activity</h6>
                  <div class="ml-auto mb-2">
                    <button @click="closeRightPanel" class="btn" v-tippy="'Close'">
                      <Fa :icon="['fal', 'times']" class=" cursor-pointer dark:text-black-400" />
                    </button>
                  </div>
                </div>
                <div class="mb-5">
                  <div class="flex items-center" v-if="query?.okrxable_type == 'user' && user">
                    <UserAvatar :user="user" class="rounded-full" :size="50" v-tippy="{
                      content: `<span class='capitalize text-sm'>${user?.profile?.full_name} </br>${user?.profile?.role || 'Unassigned'} </span>`,
                      placement: 'top'
                    }" />
                    <div class="ml-2">
                      <div class="font-medium dark:text-black-400">{{ getScoreboardName(currentOkrx) }}</div>
                    </div>
                  </div>
                  <div v-else-if="currentOkrx?.okrxable_type == 'huddle' && huddle">
                    <Spinner color="purple" v-if="isLoading" class="mx-auto" size="10" />
                    <div v-else class="flex items-center">
                      <div v-if="huddleUsers.length > 0" class="mr-2">
                        <UserAvatarGroup :users="huddleUsers" />
                      </div>
                      <div>
                        <div class="font-medium dark:text-white">{{ getScoreboardName(currentOkrx) }}</div>
                        <div class="flex items-center space-x-1">
                          <div class="text-base dark:text-black-400">{{ huddle.name }} / </div>
                          <PopoverUsers :referenceProps="{ class: 'grow flex-col flex' }"
                            :huddle="currentOkrx.okrxable">
                            <div class="text-sm text-gray-500 cursor-pointer dark:text-white" v-tippy="'View Members'">
                              {{ currentOkrx?.okrxable?.huddle_users_count }} member{{
                                currentOkrx?.okrxable?.huddle_users_count > 1 ?
                                  's' :
                                  '' }}
                            </div>
                          </PopoverUsers>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <router-view :okrx="currentOkrx" v-if="currentOkrx" />
              </div>
            </PerfectScrollbar>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { Spinner, Button } from 'flowbite-vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { okrxStore } from '@/stores/okrx/okrx';
import { huddleStore } from '@/stores/huddle/huddle'
import { userStore } from '@/stores/user';

// enums
import Model from '@/enum/modules/Model';

// types
import OkrxType from '@/enum/modules/okrx/OkrxType';
import type { Okrx } from '@/types/Okrx/Okrx';
import type { User } from '@/types/User/User'
import type { Huddle } from '@/types/Huddle/Huddle'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import ActivityLogs from '@/components/atomic-design/molecules/ActivityLogs/index.vue'
import Table from '@/components/atomic-design/molecules/Table.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import UserAvatarGroup from '@/components/atomic-design/molecules/UserAvatarGroup.vue';
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import Filters from './components/Filters/index.vue'
import Members from './components/Members/index.vue'
import PopoverUsers from './components/PopoverUsers.vue';
import Progress from './components/Progress/index.vue'


const table = ref<InstanceType<typeof Table>>()
const noData = ref(false)
const isLoading = ref(false)

const isOrigSizeSet = ref(false);
const isShowRightPanel = ref(false)
const mainContentWidth = ref(0)
const currentOkrx = ref()

const route = useRoute();
const router = useRouter();

const query = ref({
  okrxable_type: 'user', // by default
  okrxable_id: null,
  search: null,
  activity_date: null,
  order_by: null,
  order_direction: 'ASC',
  type: 'okr', // by default
  eager_loads: [
    'latestActivity.causer',
  ],
})

const dynamicQuery = computed(() => ({
  ...query.value,
  eager_loads: [
    'latestActivity.causer.profile',
    ...(query.value.okrxable_type === 'user'
      ? ['okrxable']
      : query.value.okrxable_type === 'huddle'
        ? ['okrxable.limitedHuddleUsers.user.profile']
        : []),
  ],
  ...(query.value.okrxable_type === 'huddle' ? { nested_with_counts: ['okrxable.huddleUsers'] } : {}),
}));

const huddle = computed(() =>
  huddleStore().entries.find((huddle: Huddle) => huddle.huddle_id == currentOkrx.value?.okrxable_id)
)
const user = computed(() =>
  userStore().entries.find((user: User) => user.user_id == currentOkrx.value?.okrxable_id)
)
const huddleUsers = computed(() => huddle.value?.limited_huddle_users?.map(i => i.user) || [])

const sortFilter = computed(() => [
  { label: 'Sort By Field', value: null },
  { label: 'Scoreboard Name', value: 'objective_statement' },
])

function getScoreboardName(data: Okrx) {
  if (data.type == OkrxType.Okr) {
    return data.objective_statement
  } else {
    return data.xfactor_statement
  }
}

function getHuddleName(data: Okrx) {
  const huddle = huddleStore().entries.find((h: Huddle) => h.huddle_id == data.okrxable_id);
  return huddle ? huddle.name ?? huddle.team_name : undefined;
}

function getScoreboardType(data: Okrx) {
  if (data.okrxable_type == 'huddle') {
    return "Team Scoreboard"
  } else {
    return "Individual"
  }
}

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  okrxStore().merge(data.data)
}


function handleSort(sort: any) {
  query.value.order_by = sort
}
function switchOrder() {
  query.value.order_direction = query.value.order_direction == 'ASC' ? 'DESC' : 'ASC'
}

function viewForScoreboardTypes(data: any) {
  query.value.okrxable_type = data
}

function viewForScoreboardLevels(data: any) {
  query.value.type = data
}

function setInitialRightPanelWidth() {
  const element = document.querySelector<HTMLElement>('.left-panel');
  if (element) {
    mainContentWidth.value = element.offsetWidth / 2;
    isOrigSizeSet.value = true
  }
};

function toggleView(data: any) {
  isLoading.value = true
  currentOkrx.value = data
  isShowRightPanel.value = true
  if (!isOrigSizeSet.value) {
    setInitialRightPanelWidth()
  }

  setTimeout(() => {
    router.push({ name: 'reporting.scoreboard_activity.logs', params: { okrx_id: data.okrx_id }, query: route.query });
    isLoading.value = false
  }, 200);
}

function closeRightPanel() {
  isShowRightPanel.value = false;
  currentOkrx.value = null;
  setTimeout(() => {
    router.push({ name: 'reporting.scoreboard_activity', query: route.query });
  }, 200);
}

// function reload() {
//   table.value?.fetch()
// }

watch(
  query,
  () => {
    // listens and close drawer expansion
    closeRightPanel()
  },
  { deep: true }
)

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
  transition: 200msease all;
}
</style>