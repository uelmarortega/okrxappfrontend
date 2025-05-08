<template>
  <div>
    <div class="mb-2 dark:text-black-400">Attendance Overview</div>

    <div class="border rounded p-3 py-4 text-right bg-white dark:bg-black-800 dark:border-gray-600">
      <div class="grid grid-cols-4 gap-4">
        <div class="col">
          <div v-if="isLoading">
            <spinner class="inline-block mr-2" />
          </div>
          <div class="text-lg dark:text-white" v-else>
            {{ data.one_on_ones_count }}
          </div>
          <div class="text-gray-500 dark:text-black-400">
            Total 1:1 Sessions
          </div>
        </div>
        <div class="col">
          <div v-if="isLoading">
            <spinner class="inline-block mr-2" />
          </div>
          <div class="text-lg text-success" v-else>
            {{ data.conducted_sessions_count }}
          </div>
          <div class="text-gray-500 dark:text-black-400">
            Total Completed
          </div>
        </div>
        <div class="col">
          <div v-if="isLoading">
            <spinner class="inline-block mr-2" />
          </div>
          <div class="text-lg text-danger" v-else>
            {{ data.missed_sessions_count }}
          </div>
          <div class="text-gray-500 dark:text-black-400">
            Total Missed
          </div>
        </div>
        <div class="col">
          <div v-if="isLoading">
            <spinner class="inline-block mr-2" />
          </div>
          <div :class="'text-lg text-' + completionColor" v-else>
            {{ completionRate }}%
          </div>
          <div class="text-gray-500 dark:text-black-400">
            Completion Rate
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted, watch, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// store
import { oneOnOneStatisticStore } from '@/stores/one_on_one/statistic'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  query: {
    type: Object,
    required: true
  }
})


const isLoading = ref(false)
const data = computed(() => oneOnOneStatisticStore().statistics)
const total = computed(() => data.value.conducted_sessions_count + data.value.missed_sessions_count)

const completionRate = computed(() => {
  if (total.value === 0) {
    return 0
  }
  return Math.round((data.value.conducted_sessions_count / total.value) * 100)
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


async function fetch() {
  isLoading.value = true
  // @ts-ignore
  oneOnOneStatisticStore().fetch({ ...props.query })
    .then(() => {
      isLoading.value = false
    })
}

onMounted(() => {
  fetch()
})

watch(() => props.query, () => {
  fetch()
})
</script>