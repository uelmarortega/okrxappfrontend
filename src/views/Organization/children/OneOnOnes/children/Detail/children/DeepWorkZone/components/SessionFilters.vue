<template>
  <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
    <!-- Search Input -->
    <div class="relative">
      <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
        <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input v-model="searchQuery" type="text" :placeholder="searchPlaceholder"
        class="block w-full min-w-[280px] h-10 pl-10 pr-4 text-base text-gray-900 bg-white dark:bg-black-600 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-300 dark:focus:ring-0 dark:text-white dark:placeholder-gray-400"
        @input="handleSearch" />
    </div>

    <!-- Filter Dropdowns -->
    <div class="flex items-center gap-3">
      <!-- Session Type Filter -->
      <div class="relative">
        <select v-model="selectedSessionType"
          class="appearance-none block w-[160px] h-10 px-4 pr-10 text-base text-gray-800 dark:text-white bg-white dark:bg-black-600 border border-gray-500 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-300 dark:focus:ring-0 cursor-pointer"
          @change="handleSessionTypeChange">
          <option value="">Session Type</option>
          <option v-for="type in sessionTypes" :key="type.value" :value="type.value">
            {{ type.label }}
          </option>
        </select>
        <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg class="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <!-- Date Filter -->
      <div class="relative">
        <select v-model="selectedDate"
          class="appearance-none block w-[140px] h-10 px-4 pr-10 text-base text-gray-800 dark:text-white bg-white dark:bg-black-600 border border-gray-500 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-300 dark:focus:ring-0 cursor-pointer"
          @change="handleDateChange">
          <option value="">Select</option>
          <option v-for="date in dateOptions" :key="date.value" :value="date.value">
            {{ date.label }}
          </option>
        </select>
        <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg class="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  format,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  subMonths
} from 'date-fns'

export type DateRangePayload = { date_start: string; date_end: string } | null

const ISO_DATE = 'yyyy-MM-dd'

defineProps({
  searchPlaceholder: {
    type: String,
    default: 'Search Session'
  },
  sessionTypes: {
    type: Array as () => { value: string; label: string }[],
    default: () => [
      { value: 'standard', label: 'Standard' },
      { value: 'drop-in', label: 'Drop-in' }
    ]
  },
  dateOptions: {
    type: Array as () => { value: string; label: string }[],
    default: () => [
      { value: 'today', label: 'Today' },
      { value: 'this-week', label: 'This Week' },
      { value: 'this-month', label: 'This Month' },
      { value: 'last-month', label: 'Last Month' }
    ]
  }
})

const emit = defineEmits<{
  search: [value: string]
  'filter-session-type': [value: string]
  'filter-date': [payload: DateRangePayload]
}>()

const searchQuery = ref('')
const selectedSessionType = ref('')
const selectedDate = ref('')

let debounceTimeout: ReturnType<typeof setTimeout> | null = null

function getDateRangeForPreset(preset: string): DateRangePayload {
  const now = new Date()
  const weekOpt = { weekStartsOn: 1 as const } // Monday

  switch (preset) {
    case 'today': {
      const d = format(now, ISO_DATE)
      return { date_start: d, date_end: d }
    }
    case 'this-week':
      return {
        date_start: format(startOfWeek(now, weekOpt), ISO_DATE),
        date_end: format(endOfWeek(now, weekOpt), ISO_DATE)
      }
    case 'this-month':
      return {
        date_start: format(startOfMonth(now), ISO_DATE),
        date_end: format(endOfMonth(now), ISO_DATE)
      }
    case 'last-month': {
      const lastMonth = subMonths(now, 1)
      return {
        date_start: format(startOfMonth(lastMonth), ISO_DATE),
        date_end: format(endOfMonth(lastMonth), ISO_DATE)
      }
    }
    default:
      return null
  }
}

function handleSearch() {
  if (debounceTimeout) {
    clearTimeout(debounceTimeout)
  }
  debounceTimeout = setTimeout(() => {
    emit('search', searchQuery.value)
  }, 300)
}

function handleSessionTypeChange() {
  emit('filter-session-type', selectedSessionType.value)
}

function handleDateChange() {
  const payload = selectedDate.value ? getDateRangeForPreset(selectedDate.value) : null
  emit('filter-date', payload)
}
</script>

<style scoped>
select {
  background-image: none;
}
</style>
