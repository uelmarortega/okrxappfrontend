<template>
  <div>
    <p class="mb-1 dark:text-white">By {{ filterHeader }}</p>
    <Dropdown dontCloseOnContentClick align="right" :width="staticWidth ? '[180px]' : '[220px]'">
      <template #trigger>
        <button type="button"
          class="px-2 py-[0.5rem] text-[.7rem] text-gray-800 border border-gray-200 bg-white rounded-md dark:bg-black-600 dark:border-gray-600"
          :class="staticWidth ? 'w-[180px]' : 'w-[220px]'">
          <div class="flex justify-between">
            <div v-if="selectedData" class="filter-long-results dark:text-white">
              {{ selectedData }}
            </div>
            <div v-else class="capitalize dark:text-white">{{ filterDefaultSelection }}</div>

            <div v-if="selectedData" @click.stop="clearData"
              v-tippy="{ content: `<span>Clear ${filterCode} filter</span>`, placement: 'top' }">
              <Fa :icon="['fal', 'close']" class="dark:text-black-400" />
            </div>
            <div class="ml-[10px]" v-else>
              <Fa :icon="['fal', 'chevron-down']" class="dark:text-black-400" />
            </div>
          </div>
        </button>
      </template>

      <template #content>
        <div class="pt-2" :class="staticWidth ? 'w-[180px]' : 'w-[220px]'">
          <div class="relative mr-3 pl-3" v-if="!staticData">
            <div class="relative flex">
              <Input v-model="searchInput" class="text-sm border border-gray-300 rounded-md py-2 px-3 truncate dark:border-gray-600"
                :placeholder="`Search ${filterHeader}`" :debounce="500" style="width: 195px" />
              <div class="absolute inset-y-0 right-2 flex items-center">
                <Fa :icon="['fal', 'search']" class="text-gray-600 dark:text-black-400" />
              </div>
            </div>
          </div>


          <div v-if="filterCode === 'members'">
            <div class="px-3 text-sm text-gray-500  mt-2">
              <p class="mt-1 dark:text-black-400">Filter (Single Selection)</p>
            </div>
            <div v-for="(  item, index  ) in memberStatuses  " :key="index">
              <div class="px-3 mt-1" v-tippy="{ content: item.name, placement: 'right' }">
                <div class="flex dark:text-black-400">
                  <input class="border border-gray-400 rounded-sm mr-3 dark:border-gray-600 dark:bg-black-600" type="checkbox"
                    :checked="isStatusSelected(item)" @change="toggleStatusSelection(item)" />
                  {{ item.name }}
                </div>
              </div>
            </div>
            <div class="px-3 text-sm text-gray-500  border-t mt-4 dark:border-t-gray-600">
              <!-- @vue-ignore -->
              <p class="mt-1 capitalize dark:text-black-400">{{ selectedStatusOptions }} Team Members</p>
            </div>
          </div>

          <!-- status and frequencies only -->
          <div v-if="staticData" class="mb-2">
            <div class="px-3 text-sm text-gray-500"
              v-if="filterCode === 'scoreboard_levels' || filterCode === 'scoreboard_types'">
              <p>Filter (Single Selection)</p>
            </div>
            <div v-for="(  item, index  ) in baseStaticFilter  " :key="index">
              <div class="px-3 mt-1" v-tippy="{ content: item.name, placement: 'right' }">
                <div class="flex dark:text-black-400">
                  <input class="border border-gray-400 rounded-sm mr-3 dark:border-gray-600 dark:bg-black-600" type="checkbox" :checked="isSelected(item)"
                    @change="toggleSelection(item)" />
                  {{ item.name }}
                </div>
              </div>
            </div>
          </div>


          <!-- other filters -->
          <!-- @vue-ignore -->
          <InfiniteScroll :store="baseFilter" :query="query" :identifier-field="baseId" class="max-h-[220px] bg-white dark:bg-black-600"
            :class="{ 'border-t mt-2 dark:border-t-gray-600': filterCode === 'clients' || filterCode === 'departments' || filterCode === 'frequencies' || filterCode === 'coaches' || filterCode === 'facilitators' || filterCode === 'huddles' }"
            v-else>
            <template v-slot:body="item">
              <div class="px-3 my-2"
                v-tippy="{ content: filterCode === 'coaches' || filterCode === 'members' || filterCode === 'facilitators' ? item.profile.full_name : item.name, placement: 'right' }">
                <div class="flex items-center dark:text-black-400">
                  <input class="border border-gray-400 rounded-sm mr-3 dark:border-gray-600 dark:bg-black-600" type="checkbox" :checked="isSelected(item)"
                    @change="toggleSelection(item)" />
                  {{ filterCode == 'coaches' || filterCode === 'members' || filterCode === 'facilitators' || filterCode
                    === 'status' ?
                    item.profile.full_name : item.name }}
                </div>
              </div>
            </template>
          </InfiniteScroll>
        </div>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watch } from 'vue'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

// stores
import { organizationStore } from '@/stores/organization/organization'
import { departmentStore } from '@/stores/department/department'
import { userStore } from '@/stores/user';
import { huddleStore } from '@/stores/huddle/huddle'

const props = defineProps({
  filterHeader: {
    type: String,
    default: 'By Filters'
  },
  filterDefault: {
    type: String,
    default: 'Default'
  },
  filterCode: {
    type: String,
    default: null,
  },
  filterModule: {
    type: String,
    default: 'one_on_one'
  },
  query: {
    type: Object,
  },
  staticWidth: Boolean,
  staticData: Boolean,
  isUserStatus: Boolean,
})

const frequencies = ref([
  {
    value: "day",
    name: "Daily",
  },
  {
    value: "week",
    name: "Weekly",
  },
  {
    value: "month",
    name: "Monthly",
  },
  {
    value: "year",
    name: "Yearly",
  },
])

const statusesOneOnOne = ref([
  {
    value: "in-progress",
    name: "In-progress",
  },
  {
    value: "stopped",
    name: "Stopped",
  },
  {
    value: "completed",
    name: "Completed",
  },
  {
    value: "missed",
    name: "Missed",
  },
])

const statusesWinWin = ref([
  {
    value: "in-progress",
    name: "In-progress",
  },
  {
    value: "on-schedule",
    name: "On-schedule",
  },
  {
    value: "completed",
    name: "Completed",
  },
  {
    value: "missed",
    name: "Missed",
  },
])

const statusesRetro = ref([
  {
    value: "in-progress",
    name: "In-progress",
  },
  {
    value: "pending",
    name: "On-schedule",
  },
  {
    value: "completed",
    name: "Completed",
  },
  {
    value: "missed",
    name: "Missed",
  },
])

const reviewTypes = ref([
  {
    value: "No Cadence/Out-of-Period Review",
    name: "No candence/Out-of-Period Review",
  },
  {
    value: "30 Days Performance Review",
    name: "30 Days Performance Review",
  },
  {
    value: "60 Days Performance Review",
    name: "60 Days Performance Review",
  },
  {
    value: "90 Days Performance Review",
    name: "90 Days Performance Review",
  },
  {
    value: "5th Month Performance Review",
    name: "5th Month Performance Review",
  },
  {
    value: "Quarterly Review",
    name: "Quarterly Review",
  },
  {
    value: "Annual Performance Review",
    name: "Annual Performance Review",
  },
])

const retroFormats = ref([
  {
    value: "GoTeam Retro",
    name: "GoTeam Retro",
  },
  {
    value: "Start, Stop, Continue",
    name: "Start, Stop, Continue",
  },
  {
    value: "What went well?",
    name: "What went well?",
  },
  {
    value: "4Ls",
    name: "4Ls",
  },
  {
    value: "Glad, Sad, Mad",
    name: "Glad, Sad, Mad",
  },
  {
    value: "The Voyage",
    name: "The Voyage",
  },
  {
    value: "Childhood Blocks",
    name: "Childhood Blocks",
  }
])

const memberStatuses = ref([
  {
    value: "all",
    name: "All Team Members",
  },
  {
    value: "active",
    name: "Active",
  },
  {
    value: "deactivated",
    name: "Deactivated",
  },
])

const scoreboardTypes = ref([
  {
    value: "user",
    name: "Individual Scoreboard",
  },
  {
    value: "huddle",
    name: "Team Scoreboard",
  },
])

const scoreboardLevels = ref([
  {
    value: "okr",
    name: "Key Result",
  },
  {
    value: "xfactor",
    name: "Xfactor",
  }
])

const searchInput = ref('')
const selectedOptions = ref([])
const selectedStatusOptions = ref('all')
const selectedScoreboardsOptions = ref('user')
const selectedScoreboardLevels = ref('okr')
const emits = defineEmits(['checked', 'memberStatus', 'scoreboardTypes', 'scoreboardLevels'])

const selectedData = computed(() => {
  const { length } = selectedOptions.value;
  if (length > 1) {
    return `${length} ${props.filterCode} selected`;
  } else if (length === 1) {
    const firstOption = selectedOptions.value[0];
    if (props.filterCode === 'coaches' || props.filterCode === 'members' || props.filterCode == 'facilitators') {
      // @ts-ignore
      return firstOption?.profile?.full_name;
    } else {
      // @ts-ignore
      return firstOption?.name;
    }
  } else {
    return '';
  }
});

const isSelected = (item: any) => {
  if (props.filterCode == 'scoreboard_types') {
    const key: any = 'value';
    if (selectedScoreboardsOptions.value === 'user') {
      return item[key] === 'user'; // Only 'All Team Members' checkbox should be selected
    }
    return selectedScoreboardsOptions.value === item[key];
  } else if (props.filterCode == 'scoreboard_levels') {
    const key: any = 'value';
    if (selectedScoreboardLevels.value === 'okr') {
      return item[key] === 'okr';
    }
    return selectedScoreboardLevels.value === item[key];
  } else {
    const key = getKeyForComparison(props.filterCode);
    return selectedOptions.value.some(selectedItem => selectedItem[key] === item[key]);
  }
};

const toggleSelection = (item: any) => {
  if (props.filterCode == 'scoreboard_types') {
    const key: any = 'value';
    // Check if 'all' is currently selected
    if (selectedScoreboardsOptions.value === 'user') {
      // @ts-ignore
      // selectedStatusOptions.value = { [key]: item[key] };
      selectedScoreboardsOptions.value = item[key]
    } else {
      // Toggle selection for the specific item
      if (selectedScoreboardsOptions.value === item[key]) {
        selectedScoreboardsOptions.value = 'user'; // Deselect and set to 'all' if it was the only item selected
      } else {
        // @ts-ignore
        // selectedStatusOptions.value = { [key]: item[key] };
        selectedScoreboardsOptions.value = item[key]
      }
    }
  } else if (props.filterCode == 'scoreboard_levels') {
    const key: any = 'value';
    // Check if 'all' is currently selected
    if (selectedScoreboardLevels.value === 'okr') {
      // @ts-ignore
      selectedScoreboardLevels.value = item[key]
    } else {
      // Toggle selection for the specific item
      if (selectedScoreboardLevels.value === item[key]) {
        selectedScoreboardLevels.value = 'okr';
      } else {
        // @ts-ignore
        selectedScoreboardLevels.value = item[key]
      }
    }
  }
  else {
    const key = getKeyForComparison(props.filterCode);
    const index = selectedOptions.value.findIndex(selectedItem => selectedItem[key] === item[key]);

    if (index !== -1) {
      selectedOptions.value.splice(index, 1);
    } else {
      // @ts-ignore
      selectedOptions.value.push(item);
    }
  }
};


const isStatusSelected = (item: any) => {
  const key: any = 'value';
  if (selectedStatusOptions.value === 'all') {
    return item[key] === 'all'; // Only 'All Team Members' checkbox should be selected
  }
  return selectedStatusOptions.value === item[key];
};

const toggleStatusSelection = (item: any) => {
  const key: any = 'value';

  // Check if 'all' is currently selected
  if (selectedStatusOptions.value === 'all') {
    // @ts-ignore
    // selectedStatusOptions.value = { [key]: item[key] };
    selectedStatusOptions.value = item[key]
  } else {
    // Toggle selection for the specific item
    if (selectedStatusOptions.value === item[key]) {
      selectedStatusOptions.value = 'all'; // Deselect and set to 'all' if it was the only item selected
    } else {
      // @ts-ignore
      // selectedStatusOptions.value = { [key]: item[key] };
      selectedStatusOptions.value = item[key]
    }
  }
};

const filterDefaultSelection = computed(() => {
  if (props.filterCode === 'members' || props.filterCode === 'coaches' || props.filterCode === 'facilitators') {
    // @ts-ignore
    return `${selectedStatusOptions.value == 'all' ? 'All' : selectedStatusOptions.value} Team Members`
  } else if (props.filterCode === 'scoreboard_types') {
    return `${selectedScoreboardsOptions.value == 'user' ? 'Individual' : 'Team'} Scoreboards`
  } else if (props.filterCode === 'scoreboard_levels') {
    return `${selectedScoreboardLevels.value == 'okr' ? 'Key Result' : 'X-Factor'} Level`
  } else {
    return props.filterDefault
  }
})

const getKeyForComparison = (filterCode: string | null) => {
  switch (filterCode) {
    case 'coaches':
    case 'members':
    case 'clients':
    case 'facilitators':
      return 'uuid';
    case 'departments':
      return 'department_id';
    case 'huddles':
      return 'huddle_id';
    default:
      return 'value';
  }
};


const query = computed(() => {
  if (props.filterCode == 'coaches' || props.filterCode == 'members' || props.filterCode == 'facilitators') {
    return {
      search: searchInput.value,
      eager_loads: ['profile'],
      // @ts-ignore
      status: selectedStatusOptions.value,
    }
  } else {
    return {
      search: searchInput.value
    }
  }
})

const baseFilter = computed(() => {
  if (props.filterCode == 'departments') {
    return departmentStore()
  } else if (props.filterCode == 'clients') {
    return organizationStore()
  } else if (props.filterCode == 'coaches') {
    return userStore()
  } else if (props.filterCode == 'members') {
    return userStore()
  } else if (props.filterCode == 'facilitators') {
    return userStore()
  } else if (props.filterCode == 'huddles') {
    return huddleStore()
  }
  return;
})
const baseStaticFilter = computed(() => {
  if (props.filterCode == 'statuses' && props.filterModule == 'one_on_one') {
    return statusesOneOnOne.value
  } else if (props.filterCode == 'frequencies') {
    return frequencies.value
  } else if (props.filterCode == 'review_types') {
    return reviewTypes.value
  } else if (props.filterCode == 'formats') {
    return retroFormats.value
  } else if (props.filterCode == 'statuses' && props.filterModule == 'win_win') {
    return statusesWinWin.value
  } else if (props.filterCode == 'statuses' && props.filterModule == 'retro') {
    return statusesRetro.value
  } else if (props.filterCode == 'members' && props.isUserStatus || props.filterCode == 'coaches' && props.isUserStatus) {
    return memberStatuses.value
  } else if (props.filterCode == 'scoreboard_types') {
    return scoreboardTypes.value
  } else if (props.filterCode == 'scoreboard_levels') {
    return scoreboardLevels.value
  }
  return;
})

const baseId = computed(() => {
  if (props.filterCode == 'departments') {
    return 'department_id'
  } else if (props.filterCode == 'clients') {
    return 'organization_id'
  } else if (props.filterCode == 'coaches') {
    return 'user_id'
  } else if (props.filterCode == 'members') {
    return 'user_id'
  } else if (props.filterCode == 'facilitators') {
    return 'user_id'
  } else if (props.filterCode == 'huddles') {
    return 'huddle_id'
  }
  return;
})

function clearData() {
  searchInput.value = ""
  selectedOptions.value = []
  selectedStatusOptions.value = 'all'
  selectedScoreboardsOptions.value = 'user'
  selectedScoreboardLevels.value = 'okr'
}

watch(() => selectedOptions.value, (v) => {
  emits('checked', v, props.filterCode)
}, { deep: true })

watch(() => selectedStatusOptions.value, (v) => {
  emits('memberStatus', v)
}, { deep: true })


watch(() => selectedScoreboardsOptions.value, (v) => {
  emits('scoreboardTypes', v)
}, { deep: true })


watch(() => selectedScoreboardLevels.value, (v) => {
  emits('scoreboardLevels', v)
}, { deep: true })

watch(() => props.query?.user_status, (v) => {
  selectedStatusOptions.value = v
}, { deep: true })
</script>
