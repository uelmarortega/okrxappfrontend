<template>
  <div>
    <p class="mb-1">By {{ filterHeader }}</p>
    <Dropdown dontCloseOnContentClick align="right" :width="staticWidth ? '[180px]' : '[240px]'">
      <template #trigger>
        <button type="button"
          class="px-2 py-[0.5rem] text-[.7rem] text-gray-800 border border-gray-200 bg-white rounded-md"
          :class="staticWidth ? 'w-[180px]' : 'w-[240px]'">
          <div class="flex justify-between">
            <div v-if="selectedData" class="filter-long-results">
              {{ selectedData }}
            </div>
            <div v-else>{{ filterDefault }}</div>

            <div v-if="selectedData" @click.stop="clearData"
              v-tippy="{ content: `<span>Clear ${filterCode} filter</span>`, placement: 'top' }">
              <Fa :icon="['fal', 'close']" />
            </div>
            <div class="ml-[10px]" v-else>
              <Fa :icon="['fal', 'chevron-down']" />
            </div>
          </div>
        </button>
      </template>

      <template #content>
        <div class="pt-2" :class="staticWidth ? 'w-[180px]' : 'w-[240px]'">
          <div class="relative mr-3 pl-3" v-if="!staticData">
            <div class="relative flex">
              <Input v-model="searchInput" class="text-sm border border-gray-300 rounded-md py-2 px-3"
                :placeholder="`Search ${filterHeader}`" :debounce="500" style="width: 350px" />
              <div class="absolute inset-y-0 right-2 flex items-center">
                <Fa :icon="['fal', 'search']" class="text-gray-600" />
              </div>
            </div>
          </div>

          <!-- status and frequencies only -->
          <div v-if="staticData" class="mb-2">
            <div v-for="(  item, index  ) in   baseStaticFilter  " :key="index">
              <div class="px-3 mt-1" v-tippy="{ content: item.name, placement: 'left' }">
                <div class="flex">
                  <input class="border border-gray-400 rounded-sm mr-3" type="checkbox" :checked="isSelected(item)"
                    @change="toggleSelection(item)" />
                  {{ item.name }}
                </div>
              </div>
            </div>
          </div>
          <!-- other filters -->
          <!-- @vue-ignore -->
          <InfiniteScroll :store="baseFilter" :query="query" :identifier-field="baseId"
            class="max-h-[240px] bg-white border-t mt-2" v-else>
            <template v-slot:body="item">
              <div class="px-3 mt-2"
                v-tippy="{ content: filterCode === 'coaches' || filterCode === 'members' ? item.profile.full_name : item.name, placement: 'left' }">
                <div class="flex items-center">
                  <input class="border border-gray-400 rounded-sm mr-3" type="checkbox" :checked="isSelected(item)"
                    @change="toggleSelection(item)" />
                  {{ filterCode == 'coaches' || filterCode === 'members' ? item.profile.full_name : item.name }}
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
// import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'
import { Spinner, Checkbox } from 'flowbite-vue'

// stores
import { organizationStore } from '@/stores/organization/organization'
import { departmentStore } from '@/stores/department/department'
import { userStore } from '@/stores/user';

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
  staticWidth: Boolean,
  staticData: Boolean,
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

const statuses = ref([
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
    value: "cancelled",
    name: "Cancelled",
  },
])

const searchInput = ref('')
const selectedOptions = ref([])
const emits = defineEmits(['checked'])

const selectedData = computed(() => {
  const { length } = selectedOptions.value;
  if (length > 1) {
    return `${length} ${props.filterCode} selected`;
  } else if (length === 1) {
    const firstOption = selectedOptions.value[0];
    if (props.filterCode === 'coaches' || props.filterCode === 'members') {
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
  const key = getKeyForComparison(props.filterCode);
  return selectedOptions.value.some(selectedItem => selectedItem[key] === item[key]);
};

const toggleSelection = (item: any) => {
  const key = getKeyForComparison(props.filterCode);
  const index = selectedOptions.value.findIndex(selectedItem => selectedItem[key] === item[key]);

  if (index !== -1) {
    selectedOptions.value.splice(index, 1);
  } else {
    // @ts-ignore
    selectedOptions.value.push(item);
  }
};

const getKeyForComparison = (filterCode: string | null) => {
  switch (filterCode) {
    case 'coaches':
    case 'members':
    case 'clients':
      return 'uuid';
    case 'departments':
      return 'department_id';
    default:
      return 'value';
  }
};


const query = computed(() => {
  if (props.filterCode == 'coaches' || props.filterCode == 'members') {
    return {
      search: searchInput.value,
      eager_loads: ['profile']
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
  }
  return;
})
const baseStaticFilter = computed(() => {
  if (props.filterCode == 'statuses') {
    return statuses.value
  } else if (props.filterCode == 'frequencies') {
    return frequencies.value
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
  }
  return;
})

function clearData() {
  searchInput.value = ""
  selectedOptions.value = []
}

watch(() => selectedOptions.value, (v) => {
  emits('checked', v, props.filterCode)
}, { deep: true })

</script>
