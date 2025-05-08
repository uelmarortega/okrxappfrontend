<template>
  <div class="bg-white rounded shadow-xs border dark:bg-black-700 dark:border-gray-600">
    <div class="border-b flex py-2 px-3 dark:border-b-gray-600">
      <div class="dark:text-white">Statistics</div>
      <div class="ml-auto flex items-center">
        <div class="mr-2">
          <QuarterlyFilter v-if="scope.scope == 'quarterly'" :scope="scope" />
          <SpecificRange v-else-if="scope.scope == 'specific-range'" :scope="scope" />
        </div>
        <div>
          <Select v-model="scope.scope" :options="scopeOptions" size="sm" />
        </div>
      </div>
    </div>
    <div class="p-3 text-center">
      <div class="grid grid-cols-4 gap-4" v-if="!isLoading">
        <div class="col">
          <div class="text-lg dark:text-black-400"> {{ total }}</div>
          <div class="text-gray-500">
            Total Sessions
          </div>
        </div>
        <div class="col">
          <div class="text-lg text-success"> {{ completed }}</div>
          <div class="text-gray-500">
            Total Conducted
          </div>
        </div>
        <div class="col">
          <div class="text-lg text-danger"> {{ missed }}</div>
          <div class="text-gray-500">
            Missed Sessions
          </div>
        </div>
        <div class="col">
          <div :class="'text-lg text-' + completionColor">
            {{ completionRate }}%
          </div>
          <div class="text-gray-500">
            Completion Rate
          </div>
        </div>
      </div>
      <spinner class="inline-block mr-2" v-else />
    </div>
  </div>
</template>

<script setup lang="ts">

// npm dependencies
import { ref, computed, onMounted, watch } from 'vue'
import { setQuarter, startOfQuarter, endOfQuarter, format } from 'date-fns'
import { Spinner } from 'flowbite-vue'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import QuarterlyFilter from './components/QuarterlyFilter.vue'
import SpecificRange from './components/SpecificRange.vue'

const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  },
})


const scope = ref({
  scope: 'all',
  year: null,
  quarter: null,
  start_date: null,
  end_date: null,
})

const isLoading = ref(false)
const total = computed(() => props.oneOnOne?.completed_one_on_one_sessions_count + props.oneOnOne?.missed_one_on_one_sessions_count)
const missed = computed(() => props.oneOnOne?.missed_one_on_one_sessions_count)
const completed = computed(() => props.oneOnOne?.completed_one_on_one_sessions_count)
const completionRate = computed(() => {
  if (total.value === 0) {
    return 0
  }
  return Math.round((completed.value / total.value) * 100)
})

const completionColor = computed(() => {
  if (completionRate.value >= 80) {
    return 'success'
  } else if (completionRate.value >= 50) {
    return 'warning'
  } else {
    return 'danger'
  }
})

const scopeOptions: any = [
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'specific-range', label: 'Specific Range' },
  { value: 'all', label: 'All Time' },
]

const dates = computed(() => {
  var date = new Date()
  if (scope.value.year) {
    date.setFullYear(scope.value.year)
    // @ts-ignore
    date = setQuarter(date, scope.value.quarter)
  }

  return {
    start: format(startOfQuarter(date), 'yyyy-MM-dd'),
    end: format(endOfQuarter(date), 'yyyy-MM-dd'),
  }
})

const query = computed(() => {
  if (scope.value.scope == 'quarterly') {
    return {
      start_date: dates.value.start,
      end_date: dates.value.end,
    }
  } else if (scope.value.scope == 'specific-range') {
    return {
      start_date: scope.value.start_date,
      end_date: scope.value.end_date,
    }
  } else {
    return {}
  }
})


function fetch() {
  isLoading.value = true
  oneOnOneStore().find(props.oneOnOne.one_on_one_id, {
    ...query.value,
    eager_load_counts: ['completedOneOnOneSessions', 'missedOneOnOneSessions'],
  })
    .then(() => {
      isLoading.value = false
    })
}

onMounted(() => {
  // @ts-ignore
  scope.value.start_date = dates.value.start
  // @ts-ignore
  scope.value.end_date = dates.value.end
})


watch(query, () => {
  fetch()
}, { deep: true })
</script>