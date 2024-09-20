<template>

  <div class="grid grid-cols-12">
    <div class="w-full col-span-4">

      <!-- Still a static data - waiting for API update -->
      <div class="border rounded p-3 m-4 px-4 bg-white">
        <div class="flex items-center justify-between pl-5">
          <div class="progress-row">
            <div class="text-md font-semibold">All Time</div>
            <div class="text-md font-semibold">Completion Rate</div>
            <div class="text-5xl font-semibold" :class="`${cssClass}`">{{ statistic }}%</div>
          </div>

          <div class="flex flex-col items-center">
            <div class="relative !w-[8rem] !h-[8rem]">
              <Doughnut :data="chartData" :options="chartOptions" />
            </div>
            <div class="flex gap-4">
              <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full bg-primary text-sm" />
                <span class="text-sm">Conducted</span>
                <span class="font-semibold">60%</span>
              </div>
              <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full bg-danger" />
                <span class="text-sm">Missed</span>
                <span class="font-semibold">20%</span>
              </div>
              <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full bg-gray-300" />
                <span class="text-sm">Pending</span>
                <span class="font-semibold">20%</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
    <div class="w-full col-span-8">
      <div class="border rounded p-6 m-4 px-5 ml-0 text-right bg-white">

        <div class="!text-left text-md font-semibold mb-5 mt-1">Meeting Details</div>

        <div class="grid grid-cols-4 gap-4 mb-3">
          <div class="col text-left">
            <div class="text-base text-gray-500 mb-2">Leader</div>
            <OneOnOneParticipants :oneOnOne="oneOnOne" :role="'leader'" />
          </div>

          <div class="col text-left">
            <div class="text-base text-gray-500 mb-2">Team Member</div>
            <OneOnOneParticipants :oneOnOne="oneOnOne" :role="'member'" />
          </div>

          <div class="col text-left">
            <div class="text-base text-gray-500 mb-2">Schedule</div>
            <Frequency isDefaultWeekly :oneOnOne="oneOnOne" />
          </div>

          <div class="col text-left">
            <div class="text-base text-gray-500 mb-2">Time Slot</div>
            <p class="whitespace-nowrap" v-if="oneOnOne.schedule">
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
import { ref, computed, type PropType } from 'vue';
import { Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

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
  statistic: {
    default: 80
  },
  color: {
    type: String,
  },
})

const toleranceFrom = ref(80)
const toleranceTo = ref(50)

const chartData = computed<any>(() => {
  var data = {
    datasets: [
      {
        backgroundColor: ['#1560f6', '#ff4e66', '#d8dbe2'],
        data: [40, 20, 80]
      }
    ]
  }

  return data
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
          return ` ${labels[dataIndex]}: ${value}%`;
        }
      }
    }
  }
}));


const cssClass = computed(() => {
  if (props.color) {
    return props.color
  } else if (props.statistic >= toleranceFrom.value) {
    return 'success'
  } else if (props.statistic >= toleranceTo.value) {
    return 'yellow'
  } else {
    return 'danger'
  }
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
