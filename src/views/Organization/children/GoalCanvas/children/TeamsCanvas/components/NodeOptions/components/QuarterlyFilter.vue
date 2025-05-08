<template>
  <div class="bg-gray-200 p-[1px] rounded-md flex dark:bg-black-600">
    <Dropdown align="right" width="[180px]">
      <template #trigger>
        <button type="button"
          class="text-indigo-600 py-1 px-2 text-sm bg-white rounded-md flex items-center hover:cursor-pointer dark:bg-black-700 dark:text-white">{{
          selectedYear }}
          <Fa :icon="['fal', 'chevron-down']" class="text-[5px] text-indigo-600 ml-1" />
        </button>
      </template>

      <template #content>
        <div v-for="year in years" :key="year" class="text-[15px] px-2 py-1 hover:bg-blue-600 hover:text-white dark:bg-black-700 dark:text-black-400 dark:hover:bg-gray-700"
          :class="{ 'bg-blue-600 !text-white': year == selectedYear }" @click="setSelectedYear(year)">
          <span class="px-10">{{ year }}</span>
        </div>
      </template>
    </Dropdown>
    <button class="px-2 text-gray-400 text-sm dark:text-black-400">
      Quarter
    </button>
    <button class="px-2 text-sm" @click="setSelectedQuarter(1)"
      :class="[{ 'bg-white text-indigo-600 dark:bg-black-700 dark:text-white text-sm': selectedQuarter === 1 }, { 'text-gray-400': selectedQuarter !== 1 }]">
      Q1
    </button>
    <button class="px-2 text-sm" @click="setSelectedQuarter(2)"
      :class="[{ 'bg-white text-indigo-600 dark:bg-black-700 dark:text-white text-sm': selectedQuarter === 2 }, { 'text-gray-400': selectedQuarter !== 2 }]">
      Q2
    </button>
    <button class="px-2 text-sm" @click="setSelectedQuarter(3)"
      :class="[{ 'bg-white text-indigo-600 dark:bg-black-700 dark:text-white text-sm': selectedQuarter === 3 }, { 'text-gray-400': selectedQuarter !== 3 }]">
      Q3
    </button>
    <button class="px-2  text-sm rounded-r-md" @click="setSelectedQuarter(4)"
      :class="[{ 'bg-white text-indigo-600 dark:bg-black-700 dark:text-white text-sm': selectedQuarter === 4 }, { 'text-gray-400': selectedQuarter !== 4 }]">
      Q4
    </button>
  </div>
</template>
<script setup lang="ts">
//npm
import { computed, onMounted } from 'vue';
import { parseISO } from 'date-fns';

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
//store
import { authStore } from '@/stores/auth';
//util
import useGenerateDates from '@/composables/utils/useGenereteDates'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';

const selectedYear = computed(() => {
  return goalCanvasStore().selectedYear ? goalCanvasStore().selectedYear : new Date().getFullYear()
})

const selectedQuarter = computed(() => {
  return goalCanvasStore().selectedQuarter
})

const years = computed(() => {
  var currentOrganization = authStore().user?.organizations.find((i) => i.uuid === authStore().current_organization_uuid)
  var org_created_at = parseISO(currentOrganization.created_at)
  var startYear = org_created_at.getFullYear()
  var endYear = new Date().getFullYear() + 4

  return useGenerateDates().generateYearsInBetween(String(startYear), String(endYear))

})

function setSelectedYear(year: any) {
  goalCanvasStore().selectedYear = year
}

function setSelectedQuarter(quarter: any) {
  goalCanvasStore().selectedQuarter = quarter
}

onMounted(() => {
  if (!goalCanvasStore().selectedYear) {
    goalCanvasStore().selectedYear = new Date().getFullYear()
  }
})

</script>