<template>
  <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
    <div class="relative">
      <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
        <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input v-model="search_query" type="text" :placeholder="search_placeholder"
        class="block w-full min-w-[280px] h-10 pl-10 pr-4 text-base text-gray-900 bg-white dark:bg-black-600 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-300 dark:focus:ring-0 dark:text-white dark:placeholder-gray-400"
        @input="handleSearch" />
    </div>

    <div class="flex items-center gap-3">
      <div class="relative">
        <select v-model="selected_session_type"
          class="appearance-none block w-[160px] h-10 px-4 pr-10 text-base text-gray-800 dark:text-white bg-white dark:bg-black-600 border border-gray-500 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-300 dark:focus:ring-0 cursor-pointer"
          @change="handleSessionTypeChange">
          <option value="">Session Type</option>
          <option v-for="type in session_types" :key="type.value" :value="type.value">
            {{ type.label }}
          </option>
        </select>
        <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg class="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div class="relative">
        <select v-model="selected_date"
          class="appearance-none block w-[140px] h-10 px-4 pr-10 text-base text-gray-800 dark:text-white bg-white dark:bg-black-600 border border-gray-500 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-300 dark:focus:ring-0 cursor-pointer"
          @change="handleDateChange">
          <option value="">Date</option>
          <option v-for="date in date_options" :key="date.value" :value="date.value">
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

defineProps({
  search_placeholder: {
    type: String,
    default: 'Search Session'
  },
  session_types: {
    type: Array as () => { value: string; label: string }[],
    default: () => [
      { value: 'standard', label: 'Standard' },
      { value: 'drop-in', label: 'Drop-in' }
    ]
  },
  date_options: {
    type: Array as () => { value: string; label: string }[],
    default: () => [
      { value: 'today', label: 'Today' },
      { value: 'this-week', label: 'This Week' },
      { value: 'this-month', label: 'This Month' },
      { value: 'last-month', label: 'Last Month' }
    ]
  }
})

const emit = defineEmits(['search', 'filter-session-type', 'filter-date'])

const search_query = ref('')
const selected_session_type = ref('')
const selected_date = ref('')

let debounce_timeout: ReturnType<typeof setTimeout> | null = null

function handleSearch() {
  if (debounce_timeout) {
    clearTimeout(debounce_timeout)
  }
  debounce_timeout = setTimeout(() => {
    emit('search', search_query.value)
  }, 300)
}

function handleSessionTypeChange() {
  emit('filter-session-type', selected_session_type.value)
}

function handleDateChange() {
  emit('filter-date', selected_date.value)
}
</script>

<style scoped>
select {
  background-image: none;
}
</style>
