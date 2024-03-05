<template>
  <div class="flex p-3 mb-4 bg-white border border-b bg-[#F9FAFC] rounded-md" :style="{ height: `${height}px` }">
    <div class="mb-4 relative" :style="{ flex: 'auto' }">
      <!-- @vue-ignore -->
      <FilterByChart :datasets="chartDataRef.datasets" @toggleChartView="toggleChartType"
        @toggleDatasetVisibility="toggleDataset" />

      <!-- @vue-ignore -->
      <Bar :data="filteredChartData" :options="chartOptions" v-if="chartView == 'bar' && !chartLoader" />

      <!-- @vue-ignore -->
      <Line :data="filteredChartData" :options="chartOptions" v-else-if="chartView == 'line' && !chartLoader" />

      <div class="flex flex-row items-center space-x-20 justify-center animate-pulse" v-else>
        <!-- Bar 1 -->
        <div class="bg-gray-100 h-[358px] w-[200px]"></div>

        <!-- Bar 2 -->
        <div class="bg-gray-100 h-[358px] w-[200px]"></div>

        <!-- Bar 3 -->
        <div class="bg-gray-100 h-[358px] w-[200px]"></div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { Bar } from 'vue-chartjs'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  TimeScale
} from 'chart.js'
import 'chartjs-adapter-date-fns'

import { ref, computed, type PropType, onBeforeMount, watch } from 'vue'
import { format } from 'date-fns'

//relative components
import FilterByChart from './components/FilterByChart.vue'


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
)

const props = defineProps({
  chartData: {
    type: Array as PropType<Array<any>>,
    default: () => []
  },
  statistics: {
    type: Object,
  },
  height: {
    type: Number,
    default: 200
  },
  activeView: {
    type: String,
    required: true,
  },
  query: {
    type: Object,
    required: true
  }
})

const chartView = ref('bar');
const chartLoader = ref(false);
const inProgress = computed(() => props.chartData?.map((i: any) => i?.in_progress))
const missed = computed(() => props.chartData?.map((i: any) => i?.missed))
const completed = computed(() => props.chartData?.map((i: any) => i?.completed))

const labels = computed(() => {
  if (props.activeView == 'all-time') {
    return ["All-Time"]
  } else {
    return props.chartData.map((i: any) => format(new Date(i.session_date), "EEE, dd MMM yyyy"));
  }
})

const chartDataRef = ref({
  labels: labels.value,
  datasets: [
    {
      label: "Inprogress",
      borderColor: "#ff8a3c",
      backgroundColor: "#ff8a3c",
      data: [],
      borderWidth: 1,
      checked: true,
    },
    {
      label: "Conducted",
      borderColor: "#2d8fff",
      backgroundColor: "#2d8fff",
      data: [],
      borderWidth: 1,
      checked: true,
    },
    {
      label: "Missed",
      borderColor: "#ff4e66",
      backgroundColor: "#ff4e66",
      data: [],
      borderWidth: 1,
      checked: true,
    },
  ]
});


const chartOptions = computed(() => ({
  maintainAspectRatio: false,
  responsive: true,
  categoryPercentage: 0.5,
  barPercentage: 0.7,
  tooltips: {
    mode: 'index',
    intersect: false
  },
  scales: {
    x: {
      display: true,
      position: "bottom",
      ticks: {
        beginAtZero: true,
      },
    },
    y: {
      display: true,
      position: "left",
      ticks: {
        beginAtZero: true,
        stepSize: 10,
      },
      grid: {
        display: false,
      },
    },
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
      callbacks: {
        label: function (context: any) {
          const label = context.dataset.label || '';
          if (label) {
            const data = context.parsed;
            return `${label}: ${data.y}`;
          }
          return '';
        },
        footer: function (tooltipItems: any) {
          const datasetIndex = tooltipItems[0].datasetIndex;
          if (datasetIndex === 1) {
            const conducted = props.chartData[tooltipItems[0].dataIndex].completed;
            const scheduled = props.chartData[tooltipItems[0].dataIndex].in_progress + props.chartData[tooltipItems[0].dataIndex].missed;
            const attendanceRate = (conducted / scheduled * 100).toFixed(2) + '%'; // Calculate attendance rate
            const averageDuration = ''; // You need to calculate average duration here
            return `Scheduled Meetings: ${scheduled}\nAttendance Rate: ${attendanceRate}\nAverage Duration: ${averageDuration}`;
          } else if (datasetIndex === 2) {
            const missed = props.chartData[tooltipItems[0].dataIndex].missed;
            const scheduled = props.chartData[tooltipItems[0].dataIndex].in_progress + props.chartData[tooltipItems[0].dataIndex].completed;
            const missRate = (missed / scheduled * 100).toFixed(2) + '%'; // Calculate miss rate
            return `Scheduled Meetings: ${scheduled}\nMiss Rate: ${missRate}`;
          }
          return '';
        }
      }
    }
  },

}))

// Create a computed property to filter datasets with checked true
const filteredChartData = computed(() => {
  return {
    labels: chartDataRef.value.labels,
    datasets: chartDataRef.value.datasets.filter((dataset: any) => dataset.checked)
  };
});

function toggleChartType(index: any) {
  chartView.value = index
}


function toggleDataset(index: number) {
  const datasets = [...chartDataRef.value.datasets];

  datasets[index].checked = datasets[index].checked; // Toggle the checked property

  chartDataRef.value = { ...chartDataRef.value, datasets: datasets };
}

onBeforeMount(() => {
  chartLoader.value = true
  toggleDataset(0);
  toggleDataset(1);
  toggleDataset(2);
});


watch([labels, inProgress, missed, completed, props.query], ([labelsValue, inProgressValue, missedValue, completedValue]) => {
  chartLoader.value = true

  chartDataRef.value.labels = labelsValue;

  // @ts-ignore
  chartDataRef.value.datasets[0].data = inProgressValue;
  // @ts-ignore
  chartDataRef.value.datasets[1].data = completedValue;
  // @ts-ignore
  chartDataRef.value.datasets[2].data = missedValue;

  setTimeout(() => {
    chartLoader.value = false
  }, 500)

}, { deep: true });
</script>