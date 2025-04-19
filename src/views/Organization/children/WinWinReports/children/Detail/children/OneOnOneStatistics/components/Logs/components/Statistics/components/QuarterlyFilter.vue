<template>
  <div class="quarterly-filter">
    <div class="flex items-center bg-gray-200 border-2 border-gray-200 rounded dark:border-gray-600 dark:bg-black-600">
      <button :class="customClass" disabled class="dark:text-white dark:!bg-black-800/50">
        Quarter:
      </button>
      <button class="px-2 h-full text-sm text-gray-700  w-full whitespace-nowrap transition-colors !min-h-[28px] dark:text-white"
        :class="scope.quarter === 1 ? 'bg-white text-primary shadow-lg dark:text-white dark:bg-black-900' : ''" @click="setSelectQuarter(1)">
        Q1
      </button>
      <button class="px-2 h-full text-sm text-gray-700 rounded w-full whitespace-nowrap transition-colors !min-h-[28px] dark:text-white"
        :class="scope.quarter === 2 ? 'bg-white text-primary shadow-lg dark:text-white dark:bg-black-900' : ''" @click="setSelectQuarter(2)">
        Q2
      </button>
      <button class="px-2 h-full text-sm text-gray-700 rounded w-full whitespace-nowrap transition-colors !min-h-[28px] dark:text-white"
        :class="scope.quarter === 3 ? 'bg-white text-primary shadow-lg dark:text-white dark:bg-black-900' : ''" @click="setSelectQuarter(3)">
        Q3
      </button>
      <button class="px-2 h-full text-sm text-gray-700 rounded w-full whitespace-nowrap transition-colors !min-h-[28px] dark:text-white"
        :class="scope.quarter === 4 ? 'bg-white text-primary shadow-lg dark:text-white dark:bg-black-900' : ''" @click="setSelectQuarter(4)">
        Q4
      </button>

      <Dropdown align="right" fullWidth>
        <template #trigger>
          <button
            class="px-2 h-full text-sm text-gray-700 rounded w-full whitespace-nowrap transition-colors !min-h-[28px] dark:text-white">
            <span>{{ scope.year }}</span>
            <Fa :icon="['fal', 'chevron-down']" class="ml-2 dark:text-black-400" />
          </button>
        </template>
        <template #content>
          <list-group>
            <list-group-item @click="setSelectedYear(year)" v-for="year in years" :key="year" class="text-gray-700 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700 dark:hover:text-white">
              {{ year }}
            </list-group-item>
          </list-group>
        </template>
      </Dropdown>
    </div>

  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, onMounted } from 'vue'
import { addYears, parseISO } from 'date-fns'
import { ListGroup, ListGroupItem } from 'flowbite-vue'

// stores
import { authStore } from '@/stores/auth'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

const props = defineProps({
  scope: {
    type: Object,
    required: true,
  },
})

// computed
const currentOrganization = computed(() => authStore().currentOrganization)
const years = computed(() => {
  var org_created_at = parseISO(currentOrganization.value.created_at)
  var number_of_years = new Date().getFullYear() - org_created_at.getFullYear() + 5
  var years = []
  for (var i = 0; i < number_of_years; i++) {
    // @ts-ignore
    years.push(addYears(org_created_at, i).getFullYear())
  }

  return years
})

const customClass = computed(() => {
  return 'px-2 h-full text-sm text-gray-700 !bg-white  w-full whitespace-nowrap transition-colors !min-h-[28px]'
})

function setSelectedYear(year: any) {
  props.scope.year = year
}

function setSelectQuarter(selected: any) {
  props.scope.quarter = selected
}

function getCurrentQuarter() {
  var month = new Date

  if (month.getMonth() + 1 <= 3) {
    return 1
  } else if (month.getMonth() + 1 <= 6) {
    return 2
  } else if (month.getMonth() + 1 <= 9) {
    return 3
  } else if (month.getMonth() + 1 <= 12) {
    return 4
  }
}

onMounted(() => {
  props.scope.year = new Date().getFullYear()
  props.scope.quarter = getCurrentQuarter()
})
</script>