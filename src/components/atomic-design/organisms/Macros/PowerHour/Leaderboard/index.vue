<template>
  <div>
    <div class="text-gray-500 mb-3 dark:text-black-400">
      Flow state ranking of all team members in your organization.
    </div>


    <div class="flex items-center justify-between whitespace-nowrap my-5">
      <div class="relative mr-3">
        <div class="relative flex">
          <Input v-model="query.keyword"
            class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
            placeholder="Search Team Member" :debounce="500" style="width: 280px" />
          <div class="absolute inset-y-0 right-2 flex items-center">
            <Fa :icon="['fal', 'search']" class="text-gray-600" />
          </div>
        </div>
      </div>

      <div class="flex items-center space-x-2">
        <label for="date-range" class="text-midnight text-base">Rank By:</label>
        <select id="date-range" v-model="selectedRange"
          class="border border-gray-300 bg-white text-midnight text-base rounded-md py-1 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 dark:bg-black-600 dark:text-white dark:focus:ring-0 dark:focus:border-gray-600 dark:border-gray-600">
          <option v-for="option in topRangeOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </div>
    </div>

    <div class="relative border border-b-0 my-4 dark:border-gray-700 dark:!border-b-0">
      <PerfectScrollbar class="w-full" :class="{ 'pt-2 pr-3 h-[600px]': !isLoading && query.top != 10 }">
        <Table :items="rankings" :identifier-field="'id'" v-if="!isLoading" isUniqueFirstRow class="dark:bg-black-900">
          <template v-slot:header>
            <tr class="bg-gray-50 text-left th:border-r dark:bg-black-700 dark:text-black-400">
              <th class="px-4 py-2 text-gray-700  border-r font-bold text-base w-[100px] text-center dark:text-black-400 dark:border-r-gray-700">
                Rank
              </th>
              <th class="px-4 py-2 text-gray-700  border-r font-bold text-base w-[350px] dark:text-black-400 dark:border-r-gray-700">
                Team Member
              </th>
              <th class="px-4 py-2 text-center border-r  text-gray-700  font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                Client
              </th>
              <th class="px-4 py-2 text-center border-r text-gray-700  font-bold text-base dark:text-black-400 dark:border-r-gray-700">
                Attendance
              </th>
              <th class="px-4 py-2 text-center text-gray-700  font-bold text-base dark:text-black-400">
                FFS
              </th>
            </tr>
          </template>

          <!-- user rank -->
          <template v-slot:uniqueRow v-if="isUserConnected">
            <td class="border-r text-base py-2 px-4 text-center bg-blue-100 dark:border-r-gray-700 dark:text-black-400 dark:bg-secondary">
              <div class="flex justify-center">
                <div class="font-bold text-md text-primary text-center dark:text-white">
                  <!-- @vue-ignore -->
                  <Fa :icon="['fas', 'caret-down']" class="mr-1 text-[15px] text-danger" v-if="!userRank?.promoted" />
                  <Fa :icon="['fas', 'caret-up']" class="mr-1 text-[15px] text-success" v-else />
                  {{ userRank?.rank }}
                </div>
              </div>
            </td>
            <td class="border-r border-b text-base py-2 px-4 bg-blue-100 dark:bg-secondary dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
              <div class="flex">
                <div class="member-list flex items-center">
                  <div class="flex">
                    <div class="member">
                      <div :row="userRank?.id" class="rounded-full hover:ring-2 hover:ring-green-300" v-tippy="{
                        content: `<span class='capitalize text-sm'>${userRank?.name} </br>(${userRank?.position ? userRank?.position : 'Unassigned'}) </span>`,
                        placement: 'top'
                      }">
                        <Avatar :value="userRank?.avatar" :size="32" :style="{
                          width: '32px',
                          height: '32px',
                        }" />
                      </div>
                    </div>
                    <div class="ml-3">
                      <div class="font-medium text-left dark:text-white">
                        {{ userRank?.name }}
                      </div>
                      <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left dark:text-black-400">
                        {{ userRank?.position || 'Unassigned' }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </td>
            <td class="border-r border-b text-base py-2 px-4 bg-blue-100 dark:bg-secondary dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
              <div class=" flex justify-center">
                <img class="w-full h-full !w-[24px]" src="/images/goteam/goteam.svg" alt="GoTeam" />
              </div>
            </td>
            <td class="border-r border-b text-base py-2 px-4 text-center font-medium bg-blue-100 dark:bg-secondary dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400"
              :class="`${cssClass(userRank?.attendance)}`">
              {{ userRank?.attendance }}
            </td>
            <td class="border-r border-b text-base text-center py-2 px-4 bg-blue-100 dark:bg-secondary dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
              {{ userRank?.ffs }}
            </td>
          </template>

          <!-- members ranking -->
          <template v-slot:body="row">
            <td class="border-r text-base py-3 px-4 text-center dark:border-r-gray-700 dark:text-black-400">
              <div class="flex justify-center">
                <img class="w-full h-full rounded !w-[30px]" :src="RankingUser.First" alt="First" v-if="row.rank == 1" />
                <img class="w-full h-full rounded !w-[30px]" :src="RankingUser.Second" alt="Second"
                  v-else-if="row.rank == 2" />
                <img class="w-full h-full rounded !w-[30px]" :src="RankingUser.Third" alt="Third"
                  v-else-if="row.rank == 3" />

                <div v-else class="font-medium text-md text-gray-400 text-center dark:text-black-400">
                  <Fa :icon="['fas', 'caret-down']" class="mr-1 text-[15px] text-danger" v-if="!row.promoted" />
                  <Fa :icon="['fas', 'caret-up']" class="mr-1 text-[15px] text-success" v-else />
                  {{ row.rank
                  }}
                </div>
              </div>
            </td>
            <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
              <div class="flex">
                <div class="member-list flex items-center">
                  <div class="flex">
                    <div class="member">
                      <div :row="row.id" class="rounded-full hover:ring-2 hover:ring-green-300" v-tippy="{
                        content: `<span class='capitalize text-sm'>${row.name} </br>(${row.position ? row.position : 'Unassigned'}) </span>`,
                        placement: 'top'
                      }">
                        <Avatar :value="row.avatar" :size="32" :style="{
                          width: '32px',
                          height: '32px',
                        }" />
                      </div>
                    </div>
                    <div class="ml-3">
                      <div class="font-medium text-left dark:text-white">
                        {{ row.name }}
                      </div>
                      <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left dark:text-black-400">
                        {{ row.position || 'Unassigned' }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </td>
            <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
              <div class=" flex justify-center">
                <img class="w-full h-full !w-[24px]" src="/images/goteam/goteam.svg" alt="GoTeam" />
              </div>
            </td>
            <td class="border-r border-b text-base py-2 px-4 text-center font-medium dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400"
              :class="`${cssClass(row.attendance)}`">
              {{ row.attendance }}
            </td>
            <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
              {{ row.ffs }}
            </td>
          </template>
        </Table>
      </PerfectScrollbar>
      <div v-if="isLoading" class="flex bg-white border-b dark:border-b-gray-600 dark:bg-black-600">
        <div class="mx-auto p-4">
          <Spinner color="purple" size="10" />
        </div>
      </div>
      <div v-else-if="rankingStore.length === 0 && !isLoading"
      class="text-center p-8 text-gray-600 text-base border-b bg-white dark:bg-black-700 dark:text-black-400 dark:border-b-gray-700">
       No ranking found
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, nextTick, watch } from 'vue'
import { Spinner } from 'flowbite-vue'

// stores
// import { userStore } from '@/stores/user'
// import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { performanceStore } from '@/stores/power_hour/performance'
import { rankingStore } from '@/stores/power_hour/ranking'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
// import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// enums
// import Model from '@/enum/modules/Model';
import RankingUser from '@/enum/modules/powerhour/RankingUser'

// common components
import Table from '@/components/atomic-design/atoms/Table.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import Avatar from '@/components/atomic-design/atoms/Avatar.vue'


type ActionableData = OneOnOne | WinWinReport

defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  actionableType: {
    type: String,
    required: true
  },
})


const isLoading = ref(false)
const topRangeOptions = [
  { label: "Top 10", value: 10 },
  { label: "Top 25", value: 25 },
  { label: "Top 50", value: 50 },
];

const selectedRange = ref(topRangeOptions[0].value);

const query: any = ref({
  keyword: null,
  top: 10,
  workspace_id: 32,
})

const performanceUser = computed(() => performanceStore()?.userPerformance)
const userRank = computed(() => rankingStore().userRank)
const isUserConnected = computed(() => !!performanceStore().userPerformance);

const rankings = computed(() => {
  const ids = rankingStore().entries.map(entry => entry.id);
  return rankingStore().entries.filter(entry => ids.indexOf(entry.id) === ids.lastIndexOf(entry.id));
});

// const oneOnOneUsers = computed<OneOnOneUser[]>(() => {
//   if (props.actionableType === Model.OneOnOne) {
//     // 1:1
//     return oneOnOneUserStore().entries.filter(
//       (entry: OneOnOneUser) => entry.one_on_one_id === props.actionableData?.one_on_one_id
//     );
//   }
//   return []; // Fallback if actionableType is not OneOnOne
// });

// const memberProfile = computed(() =>
//   userStore().entries.find((i: any) => i.user_id == oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id
//   )?.profile)

// const userId = computed(() => {
//   // @ts-ignore
//   return props.actionableType === Model.OneOnOne ? memberProfile.value?.user_id : props.actionableData?.user_id;
// });

function cssClass(attendance: any) {
  if (attendance >= 80) {
    return 'success'
  } else if (attendance >= 50) {
    return 'yellow'
  } else {
    return 'danger'
  }
}


function getRankings() {
  isLoading.value = true
  rankingStore().clear()

  nextTick(() => {
    rankingStore().get({
      params: {
        ...query.value
      }
    }).then(() => {
      isLoading.value = false
    })
  },)
}

function getUserRank() {
  rankingStore().fetchUserRank({ keyword: performanceUser.value?.user.name, workspace_id: 32 })
}

watch(selectedRange, (newValue) => {
  query.value.top = newValue
}, { deep: true });

watch(() => query.value.keyword, (newValue) => {
  if (!newValue) {
    delete query.value.keyword;
  }
});

watch(() => query.value, () => {
  getRankings()
}, { immediate: false, deep: true })

onMounted(() => {
  getUserRank()
  getRankings()
})

</script>


<style lang="scss" scoped>
.success {
  color: #34D188 !important;
}

.yellow {
  color: #FFA953 !important;
}

.danger {
  color: #FF4E66 !important;
}

.member-list {
  .item {
    margin: 0 -10px;

    &:first-child {
      margin-left: 0;
    }
  }
}
</style>
