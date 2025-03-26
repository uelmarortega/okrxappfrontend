<template>

  <div class="grid grid-cols-12">
    <div class="w-full col-span-4">

      <div class="border rounded p-3 m-4 px-4 bg-white dark:bg-black-700 dark:border-gray-600">
        <div class="md:flex items-center justify-between">
          <div class="progress-row md:pl-5 sm:mb-2">
            <div class="text-md font-semibold dark:text-black-400">All Time</div>
            <div class="text-md font-semibold dark:text-black-400">Completion Rate</div>

            <div v-if="isLoading" class="mt-4">
              <Spinner color="purple" size="8" />
            </div>
            <div v-else class="text-5xl font-semibold" :class="`${cssClass}`">{{ completionRate }}%</div>
          </div>

          <div class="flex flex-col items-center">
            <div class="relative !w-[8rem] !h-[8rem]">
              <Doughnut :data="chartData" :options="chartOptions" />
            </div>
            <div class="md:flex gap-4">
              <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full bg-[#4D11F6] text-sm" />
                <span class="text-sm dark:text-black-400">Conducted</span>
                <span class="font-semibold">{{ data.conducted_sessions_count }}</span>
              </div>
              <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full bg-[#ff4e66]" />
                <span class="text-sm dark:text-black-400">Missed</span>
                <span class="font-semibold">{{ data.missed_sessions_count }}</span>
              </div>
              <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full bg-gray-300" />
                <span class="text-sm dark:text-black-400">Pending</span>
                <span class="font-semibold">{{ data.pending_sessions_count }}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
    <div class="w-full col-span-8">
      <div class="border rounded p-6 m-4 px-5 ml-0 text-right bg-white dark:bg-black-700 dark:border-gray-600">

        <div class="!text-left text-md font-semibold mb-5 mt-1 dark:text-black-400">Meeting Details</div>

        <div class="md:grid grid-cols-4 gap-4 mb-1">
          <div class="col text-left sm:mb-2">
            <div class="text-base text-gray-500 mb-2 dark:text-black-400">Leader</div>
            <OneOnOneParticipants :oneOnOne="oneOnOne" :role="'leader'" />
          </div>

          <div class="col text-left sm:mb-2">
            <div class="text-base text-gray-500 mb-2 dark:text-black-400">Team Member</div>
            <OneOnOneParticipants :oneOnOne="oneOnOne" :role="'member'" />
          </div>

          <div class="col text-left sm:mb-2">
            <div class="text-base text-gray-500 mb-2 dark:text-black-400">Schedule</div>
            <Frequency isDefaultWeekly :oneOnOne="oneOnOne" />
          </div>

          <div class="col text-left sm:mb-2">
            <div class="text-base text-gray-500 mb-2 dark:text-black-400">Time Slot</div>
            <p class="whitespace-nowrap dark:text-black-400" v-if="oneOnOne.schedule">
              <TimeSchedule :time="oneOnOne.schedule" />
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, watch } from 'vue';
import { Spinner } from 'flowbite-vue'
import { Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

// store
import { oneOnOneStatisticStore } from '@/stores/one_on_one/statistic'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// atomic components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

// relative components
import OneOnOneParticipants from '../../List/components/OneOnOneParticipants/index.vue'
import Frequency from '../../List/components/Frequency.vue'


ChartJS.register(ArcElement, Tooltip, Legend)

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  color: {
    type: String,
  },
})

const toleranceFrom = ref(80)
const toleranceTo = ref(50)

const isLoading = ref(false)
const data = computed(() => oneOnOneStatisticStore().statistics)
const total = computed(() => data.value.conducted_sessions_count + data.value.missed_sessions_count)

const completionRate = computed(() => {
  if (total.value === 0) {
    return 0
  }
  return Math.round((data.value.conducted_sessions_count / total.value) * 100)
})

const chartData = computed<any>(() => {
  var cData = {
    datasets: [
      {
        backgroundColor: ['#4D11F6', '#ff4e66', '#d8dbe2'],
        data: [data.value.conducted_sessions_count, data.value.missed_sessions_count, data.value.pending_sessions_count]
      }
    ]
  }

  return cData
})

const chartOptions = computed<any>(() => ({
  maintainAspectRatio: false,
  animation: true,
  responsive: true,
  chartArea: {
    backgroundColor: '#f3f7fa'
  },
  plugins: {
    legend: {
      position: 'bottom'
    },
    tooltip: {
      callbacks: {
        label: function (tooltipItem: any) {
          const dataIndex = tooltipItem.dataIndex;
          const value = tooltipItem.raw;

          const labels = ['Conducted', 'Missed', 'Pending'];
          return ` ${labels[dataIndex]}: ${value}`;
        }
      }
    }
  }
}));

const cssClass = computed(() => {
  if (props.color) {
    return props.color
  } else if (completionRate.value >= toleranceFrom.value) {
    return 'success'
  } else if (completionRate.value >= toleranceTo.value) {
    return 'yellow'
  } else {
    return 'danger'
  }
})


async function fetch() {
  isLoading.value = true
  // @ts-ignore
  oneOnOneStatisticStore().fetch({ one_on_one_id: props.oneOnOne?.one_on_one_id })
    .then(() => {
      isLoading.value = false
    })
}

onMounted(() => {
  fetch()
})

watch(() => props.oneOnOne, () => {
  fetch()
})


</script>


<style lang="scss" scoped>
.progress-row {

  .success {
    color: #34D188 !important;
  }

  .yellow {
    color: #FFA953 !important;
  }

  .danger {
    color: #FF4E66 !important;
  }
}
</style>
