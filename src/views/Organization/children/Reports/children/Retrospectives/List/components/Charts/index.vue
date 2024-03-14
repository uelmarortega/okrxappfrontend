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
  query: {
    type: Object,
    required: true
  },
  dateView: String,
})

const chartView = ref('bar');
const chartLoader = ref(false);

interface Dataset {
  label: string;
  borderColor: string;
  backgroundColor: string;
  data: any[];
  borderWidth: number;
  checked: boolean;
}

interface ChartData {
  labels: any[];
  datasets: Dataset[];
}

const chartDataRef = ref<ChartData>({
  labels: ['All Time'],
  datasets: [
    {
      label: "On-Schedule",
      borderColor: "#34d188",
      backgroundColor: "#34d188",
      data: [],
      borderWidth: 1,
      checked: true,
    },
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

// regular datasets
const onSchedule = computed(() => props.chartData?.map((i: any) => i?.on_schedule))
const inProgress = computed(() => props.chartData?.map((i: any) => i?.in_progress))
const missed = computed(() => props.chartData?.map((i: any) => i?.missed))
const completed = computed(() => props.chartData?.map((i: any) => i?.completed))

const chartOptions = computed<any>(() => ({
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

function toggleDataset() {
  const datasets = [...chartDataRef.value.datasets];
  chartDataRef.value = { ...chartDataRef.value, datasets: datasets };
}

onBeforeMount(() => {
  chartLoader.value = true
  // @vue-ignore
  toggleDataset();
});


watch([onSchedule, inProgress, missed, completed], ([onScheduleValue, inProgressValue, missedValue, completedValue]) => {
  chartLoader.value = true

  if (props.dateView == 'quarter') {
    const groupedData = props.chartData?.reduce((acc, cur) => {
      const monthYear = format(new Date(cur.session_date), "MMMM, yyyy");
      if (!acc[monthYear]) {
        acc[monthYear] = { onSchedule: 0, inProgress: 0, missed: 0, completed: 0 };
      }
      acc[monthYear].onSchedule += cur.on_schedule;
      acc[monthYear].inProgress += cur.in_progress;
      acc[monthYear].missed += cur.missed;
      acc[monthYear].completed += cur.completed;
      return acc;
    }, {});

    // Sort the keys (quarters) based on their chronological order
    const sortedKeys = Object.keys(groupedData).sort((a, b) => {
      const dateA = new Date(a);
      const dateB = new Date(b);
      // @ts-ignore
      return dateA - dateB;
    });

    chartDataRef.value.labels = sortedKeys;
    chartDataRef.value.datasets[0].data = sortedKeys.map(key => groupedData[key].onSchedule);
    chartDataRef.value.datasets[1].data = sortedKeys.map(key => groupedData[key].inProgress);
    chartDataRef.value.datasets[2].data = sortedKeys.map(key => groupedData[key].completed);
    chartDataRef.value.datasets[3].data = sortedKeys.map(key => groupedData[key].missed);

  } else if (props.dateView == 'week' || props.dateView == 'month' || props.dateView == 'custom') {
    chartDataRef.value.labels = props.chartData?.map((i: any) => format(new Date(i.session_date), "EEE, dd MMM yyyy"));
  } else if (props.dateView == 'year') {

    const groupedData = props.chartData?.reduce((acc, cur) => {
      const monthYear = format(new Date(cur.session_date), "MMMM yyyy");
      if (!acc[monthYear]) {
        acc[monthYear] = { onSchedule: 0, inProgress: 0, missed: 0, completed: 0 };
      }
      acc[monthYear].onSchedule += cur.on_schedule;
      acc[monthYear].inProgress += cur.in_progress;
      acc[monthYear].missed += cur.missed;
      acc[monthYear].completed += cur.completed;
      return acc;
    }, {});

    // Initialize an array with months to ensure ordering
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    const yearMonthsData = <any>{};

    // Initialize year months data
    Object.keys(groupedData).forEach(key => {
      const [month, year] = key.split(" ");
      if (!yearMonthsData[year]) {
        yearMonthsData[year] = {};
      }
      yearMonthsData[year][month] = groupedData[key];
    });

    // Prepare labels and data
    const labels = <any>[];
    const datasetsData = [[], [], []];

    Object.keys(yearMonthsData).forEach(year => {
      months.forEach(month => {
        const monthYearKey = `${month} ${year}`;
        labels.push(monthYearKey);
        const data = yearMonthsData[year][month] || { onSchedule: 0, inProgress: 0, missed: 0, completed: 0 };
        // @ts-ignore
        datasetsData[0].push(data.onSchedule);
        // @ts-ignore
        datasetsData[1].push(data.inProgress);
        // @ts-ignore
        datasetsData[2].push(data.completed);
        // @ts-ignore
        datasetsData[3].push(data.missed);
      });
    });

    chartDataRef.value.labels = labels;
    chartDataRef.value.datasets[0].data = datasetsData[0];
    chartDataRef.value.datasets[1].data = datasetsData[1];
    chartDataRef.value.datasets[2].data = datasetsData[2];
    chartDataRef.value.datasets[3].data = datasetsData[3];
  } else {
    chartDataRef.value.labels = ["All-Time"]
  }

  // @ts-ignore
  chartDataRef.value.datasets[0].data = onScheduleValue;
  // @ts-ignore
  chartDataRef.value.datasets[1].data = inProgressValue;
  // @ts-ignore
  chartDataRef.value.datasets[2].data = completedValue;
  // @ts-ignore
  chartDataRef.value.datasets[3].data = missedValue;



  setTimeout(() => {
    chartLoader.value = false
  }, 500)

}, { deep: true });
</script>