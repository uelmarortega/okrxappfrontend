<template>
  <div class="flex p-3 mb-4 bg-white border border-b bg-[#F9FAFC] rounded-md dark:border-b-gray-600 dark:border-gray-600 dark:bg-black-700" :style="{ height: `${height}px` }">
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
        <div class="bg-gray-100 h-[358px] w-[200px] dark:bg-black-400"></div>

        <!-- Bar 2 -->
        <div class="bg-gray-100 h-[358px] w-[200px] dark:bg-black-400"></div>

        <!-- Bar 3 -->
        <div class="bg-gray-100 h-[358px] w-[200px] dark:bg-black-400"></div>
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

// store
import { useThemeStore } from '@/stores/theme/theme';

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

const isDark = computed(() => useThemeStore().theme === "dark");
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
      borderColor: "#4D11F6",
      backgroundColor: "#4D11F6",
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
const avgSessionDuration = computed(() => props.chartData?.map((i: any) => i?.average_session_duration))
const totalAverageSessionDuration = computed(() => {
  const average = props.statistics?.average_session_duration / 1000;
  const hours = Math.floor(average / 3600);
  const minutes = Math.floor((average % 3600) / 60);
  const formattedHrs = String(hours).padStart(2, "0");
  const formattedMins = String(minutes).padStart(2, "0");

  return `${formattedHrs}h ${formattedMins}m`;
})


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
        color: isDark.value ? 'white' : 'gray'
      },
      grid: {
        display: isDark.value ? true : false,
        color: isDark.value ? '#787E95' : 'gray'
      },
    },
    y: {
      display: true,
      position: "left",
      ticks: {
        beginAtZero: true,
        stepSize: 10,
        color: isDark.value ? 'white' : 'gray'
      },
      grid: {
        display: isDark.value ? true : false,
        color: isDark.value ? '#787E95' : 'gray'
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
          if (props.dateView == 'all-time') {
            if (datasetIndex === 2) {
              const conducted = props.chartData[tooltipItems[0].dataIndex].completed;
              const scheduled = props.chartData[tooltipItems[0].dataIndex].on_schedule + props.chartData[tooltipItems[0].dataIndex].in_progress + props.chartData[tooltipItems[0].dataIndex].completed + props.chartData[tooltipItems[0].dataIndex].missed;
              const attendanceRate = (conducted / scheduled * 100).toFixed(2) + '%'; // Calculate attendance rate
              const averageDuration = props.dateView == 'all-time' ? totalAverageSessionDuration.value : '';
              return `Scheduled Win:Wins: ${scheduled}\nAttendance Rate: ${attendanceRate}\nAverage Duration: ${averageDuration}`;
            } else if (datasetIndex === 3) {
              const missed = props.chartData[tooltipItems[0].dataIndex].missed;
              const scheduled = props.chartData[tooltipItems[0].dataIndex].on_schedule + props.chartData[tooltipItems[0].dataIndex].in_progress + props.chartData[tooltipItems[0].dataIndex].completed + props.chartData[tooltipItems[0].dataIndex].missed;
              const missRate = (missed / scheduled * 100).toFixed(2) + '%'; // Calculate miss rate
              return `Scheduled Win:Wins: ${scheduled}\nMissed Rate: ${missRate}`;
            }
            return '';
          }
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

function getAverageSessionDuration(perDateDuration: number, perTotalCount: number) {
  if (perTotalCount === 0 || perDateDuration === 0 || isNaN(perDateDuration) || isNaN(perTotalCount)) {
    return '00h 00m';
  }

  const data = perDateDuration / perTotalCount
  const average = data / 1000;
  const hours = Math.floor(average / 3600);
  const minutes = Math.floor((average % 3600) / 60);
  const formattedHrs = String(hours).padStart(2, "0");
  const formattedMins = String(minutes).padStart(2, "0");

  return `${formattedHrs}h ${formattedMins}m`;
}

function getAverageSessionDurationByDay(perDateDuration: number) {
  const average = perDateDuration / 1000;
  const hours = Math.floor(average / 3600);
  const minutes = Math.floor((average % 3600) / 60);
  const formattedHrs = String(hours).padStart(2, "0");
  const formattedMins = String(minutes).padStart(2, "0");

  return `${formattedHrs}h ${formattedMins}m`;
}

onBeforeMount(() => {
  chartLoader.value = true
  // @vue-ignore
  toggleDataset();
});


watch([onSchedule, inProgress, missed, completed, avgSessionDuration], ([onScheduleValue, inProgressValue, missedValue, completedValue]) => {
  chartLoader.value = true

  // QUARTER AND YEAR
  if (props.dateView == 'quarter' || props.dateView == 'year') {
    const groupedByMonth = props.chartData.reduce((groups, item) => {
      const date = new Date(item.review_date);
      const year = date.getFullYear();
      const month = date.toLocaleString("default", { month: "long" });
      const key = `${month} ${year}`;

      if (!groups[key]) {
        groups[key] = {
          month: `${month} ${year}`,
          onSchedule: 0,
          inProgress: 0,
          missed: 0,
          completed: 0,
          avgSessionDuration: 0,
          count: 0,
        };
      }

      groups[key].onSchedule += parseFloat(item.on_schedule);
      groups[key].inProgress += parseFloat(item.in_progress);
      groups[key].missed += parseFloat(item.missed);
      groups[key].completed += parseFloat(item.completed);
      groups[key].avgSessionDuration += parseFloat(item.average_session_duration);
      groups[key].count++;

      return groups;
    }, {});

    // @ts-ignore
    const labels = [];
    const onScheduleTotals = [];
    const inProgressTotals = [];
    const completedTotals = [];
    const missedTotals = [];
    const averageSessionDurationTotals = [];

    const countsByMonth = {};

    for (const key in groupedByMonth) {
      if (Object.prototype.hasOwnProperty.call(groupedByMonth, key)) {
        const monthData = groupedByMonth[key];
        const month = monthData.month.split(" ")[0]; // Extract month name

        // @ts-ignore
        if (!countsByMonth[month]) {
          // @ts-ignore
          countsByMonth[month] = 0;
        }
        // @ts-ignore
        countsByMonth[month] += monthData.count;

        labels.push(monthData.month);
        onScheduleTotals.push(monthData.onSchedule)
        inProgressTotals.push(monthData.inProgress);
        completedTotals.push(monthData.completed);
        missedTotals.push(monthData.missed);
        averageSessionDurationTotals.push(monthData.avgSessionDuration, monthData.count)
      }
    }

    chartDataRef.value.labels = labels;
    chartDataRef.value.datasets[0].data = onScheduleTotals;
    chartDataRef.value.datasets[1].data = inProgressTotals;
    chartDataRef.value.datasets[2].data = completedTotals;
    chartDataRef.value.datasets[3].data = missedTotals;

    // @ts-ignore
    chartOptions.value.plugins.tooltip.callbacks.footer = function (tooltipItems) {
      const datasetIndex = tooltipItems[0].datasetIndex;
      // @ts-ignore
      const quarterKey = labels[tooltipItems[0].dataIndex];
      const quarterData = groupedByMonth[quarterKey];
      const scheduled = quarterData.onSchedule + quarterData.inProgress + quarterData.missed + quarterData.completed;

      if (datasetIndex === 2) {
        // @ts-ignore
        const averageDuration = getAverageSessionDuration(quarterData.avgSessionDuration, countsByMonth[quarterKey.split(" ")[0]] // Pass the count for this quarter to the function
        );
        const attendanceRate = (quarterData.completed / scheduled * 100).toFixed(2) + '%';
        return `Scheduled Win:Wins: ${scheduled}\nAttendance Rate: ${attendanceRate}\nAverage Duration: ${averageDuration}`;
      } else if (datasetIndex === 3) {
        const missed = quarterData.missed;
        const missRate = (missed / scheduled * 100).toFixed(2) + '%'; // Calculate miss rate
        return `Scheduled Win:Wins: ${scheduled}\nMissed Rate: ${missRate}`;
      }
      return '';
    };

  }

  // MONTH, WEEK, CUSTOM
  else if (props.dateView == 'week' || props.dateView == 'month' || props.dateView == 'custom') {
    chartDataRef.value.labels = props.chartData?.map((i: any) => format(new Date(i.review_date), "EEE, dd MMM yyyy"));

    // @ts-ignore
    chartDataRef.value.datasets[0].data = onScheduleValue;
    // @ts-ignore
    chartDataRef.value.datasets[1].data = inProgressValue;
    // @ts-ignore
    chartDataRef.value.datasets[2].data = completedValue;
    // @ts-ignore
    chartDataRef.value.datasets[3].data = missedValue;
    // @ts-ignore
    chartOptions.value.plugins.tooltip.callbacks.footer = function (tooltipItems) {
      const datasetIndex = tooltipItems[0].datasetIndex;
      if (datasetIndex === 2) {

        const conducted = props.chartData[tooltipItems[0].dataIndex].completed;
        const scheduled = props.chartData[tooltipItems[0].dataIndex].on_schedule + props.chartData[tooltipItems[0].dataIndex].in_progress + props.chartData[tooltipItems[0].dataIndex].completed + props.chartData[tooltipItems[0].dataIndex].missed;
        const attendanceRate = (conducted / scheduled * 100).toFixed(2) + '%'; // Calculate attendance rate
        const averageDuration = getAverageSessionDurationByDay(props.chartData[tooltipItems[0].dataIndex].average_session_duration);
        return `Scheduled Win:Wins: ${scheduled}\nAttendance Rate: ${attendanceRate}\nAverage Duration: ${averageDuration}`;
      } else if (datasetIndex === 3) {
        const missed = props.chartData[tooltipItems[0].dataIndex].missed;
        const scheduled = props.chartData[tooltipItems[0].dataIndex].on_schedule + props.chartData[tooltipItems[0].dataIndex].in_progress + props.chartData[tooltipItems[0].dataIndex].completed + props.chartData[tooltipItems[0].dataIndex].missed;
        const missRate = (missed / scheduled * 100).toFixed(2) + '%'; // Calculate miss rate
        return `Scheduled Win:Wins: ${scheduled}\nMissed Rate: ${missRate}`;
      }
      return '';
    };

  } else {
    // ALL TIME
    chartDataRef.value.labels = ["All-Time"]

    // @ts-ignore
    chartDataRef.value.datasets[0].data = onScheduleValue;
    // @ts-ignore
    chartDataRef.value.datasets[1].data = inProgressValue;
    // @ts-ignore
    chartDataRef.value.datasets[2].data = completedValue;
    // @ts-ignore
    chartDataRef.value.datasets[3].data = missedValue;
    // @ts-ignore
    chartOptions.value.plugins.tooltip.callbacks.footer = function (tooltipItems) {
      const datasetIndex = tooltipItems[0].datasetIndex;
      if (datasetIndex === 2) {

        const conducted = props.chartData[tooltipItems[0].dataIndex].completed;
        const scheduled = props.chartData[tooltipItems[0].dataIndex].on_schedule + props.chartData[tooltipItems[0].dataIndex].in_progress + props.chartData[tooltipItems[0].dataIndex].completed + props.chartData[tooltipItems[0].dataIndex].missed;
        const attendanceRate = (conducted / scheduled * 100).toFixed(2) + '%'; // Calculate attendance rate
        const averageDuration = totalAverageSessionDuration.value;
        return `Scheduled Win:Wins: ${scheduled}\nAttendance Rate: ${attendanceRate}\nAverage Duration: ${averageDuration}`;

      } else if (datasetIndex === 3) {
        const missed = props.chartData[tooltipItems[0].dataIndex].missed;
        const scheduled = props.chartData[tooltipItems[0].dataIndex].on_schedule + props.chartData[tooltipItems[0].dataIndex].in_progress + props.chartData[tooltipItems[0].dataIndex].completed + props.chartData[tooltipItems[0].dataIndex].missed;
        const missRate = (missed / scheduled * 100).toFixed(2) + '%'; // Calculate miss rate
        return `Scheduled Win:Wins: ${scheduled}\nMissed Rate: ${missRate}`;
      }
      return '';
    };
  }

  setTimeout(() => {
    chartLoader.value = false
  }, 500)

}, { deep: true });
</script>