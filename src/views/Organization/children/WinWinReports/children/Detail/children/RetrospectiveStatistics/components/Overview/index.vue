<template>
  <div>
    <div class="mb-2 dark:text-black-400">Attendance Overview</div>

    <div class="border rounded p-3 py-4 text-right bg-white dark:bg-black-800 dark:border-gray-600">
      <div class="grid grid-cols-5 gap-5">
        <div class="col">
          <div v-if="isLoading">
            <Spinner color="purple" class="inline-block mr-2" />
          </div>
          <div class="text-lg dark:text-white" v-else>
            {{ data.total_boards }}
          </div>
          <div class="text-gray-500 dark:text-black-400">
            Total Retro Board
          </div>
        </div>
        <div class="col">
          <div v-if="isLoading">
            <Spinner color="purple" class="inline-block mr-2" />
          </div>
          <div class="text-lg text-primary" v-else>
            {{ data.times_run }}
          </div>
          <div class="text-gray-500 dark:text-black-400">
            Times Run
          </div>
        </div>
        <div class="col">
          <div v-if="isLoading">
            <Spinner color="purple" class="inline-block mr-2" />
          </div>
          <div class="text-lg text-success" v-else>
            {{ data.completed }}
          </div>
          <div class="text-gray-500 dark:text-black-400">
            Total Completed
          </div>
        </div>
        <div class="col">
          <div v-if="isLoading">
            <Spinner color="purple" class="inline-block mr-2" />
          </div>
          <div class="text-lg text-danger" v-else>
            {{ data.missed }}
          </div>
          <div class="text-gray-500 dark:text-black-400">
            Total Missed
          </div>
        </div>
        <div class="col">
          <div v-if="isLoading">
            <Spinner color="purple" class="inline-block mr-2" />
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
import { retrospectiveStatisticStore } from '@/stores/retrospective/statistic'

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
const data = computed(() => retrospectiveStatisticStore().statistics)
const total = computed(() => data.value.completed + data.value.missed)

const completionRate = computed(() => {
  if (total.value === 0) {
    return 0
  }
  return Math.round((data.value.completed / total.value) * 100)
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
  retrospectiveStatisticStore().fetch({ ...props.query })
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