<template>
  <div class="h-[200px]">
    <!-- @vue-ignore -->
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Bar } from 'vue-chartjs'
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
import { computed, type PropType } from 'vue'
import { parseISO } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import type { DailyTarget } from '@/types/Okrx/DailyTarget'

// store
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'

// composables
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance'
import useOkrxWaypoint from '@/composables/utils/Okrx/Lead/useOkrxWaypoint'
import useFloat from '@/composables/utils/useFloat'
import useTooltip from '@/composables/utils/Okrx/Lead/ChartJs/useTooltip'
import useDaysOfWeek from '@/composables/utils/useDaysOfWeek'
import Frequency from '@/enum/modules/okrx/Frequency'
import useWaypointChartData from '@/composables/utils/Okrx/Lead/ChartJs/useWaypointChartData'
import useEntryChartData from '@/composables/utils/Okrx/Lead/ChartJs/useEntryChartData'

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
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// computed
const okrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx))
const okrxWaypointData = computed(() => {
  if (props.okrx.frequency == Frequency.Daily) {
    let data: Array<object> = []
    okrxWaypoints.value.forEach((okrx_waypoint) => {
      const daily_targets = okrx_waypoint.daily_targets
      daily_targets?.forEach((target) => {
        data.push({
          name: useDaysOfWeek().days.find((i: any) => i.value == target.day)?.full_label,
          y: target.value,
          x: target.date
        })
      })
    })

    return data
  } else {
    return useWaypointChartData().getNoneDailyChartData(props.okrx, okrxWaypoints.value)
  }
})
const okrxEntries = computed<OkrxEntry[]>(() =>
  okrxEntryStore().entries.filter((entry: OkrxEntry) => entry.okrx_id == props.okrx.okrx_id)
)
const okrxEntryData = computed(() => {
  if (props.okrx.frequency == Frequency.Daily) {
    let data: Array<object> = []

    okrxWaypoints.value.forEach((okrx_waypoint) => {
      const daily_targets = okrx_waypoint.daily_targets

      daily_targets?.forEach((target) => {
        const entry = okrxEntries.value.find((entry) => entry.date == target.date)

        if (entry) {
          data.push({
            y: entry.value,
            x: entry.date,
            ...getToleranceAttributes(entry, target)
          })
        } else {
          data.push({
            y: 0,
            x: target.date,
            ...getToleranceAttributes({ value: 0, date: target.date }, target)
          })
        }
      })
    })

    return data
  }

  return useEntryChartData().getNoneDailyChartData(
    props.okrx,
    okrxWaypoints.value,
    okrxEntries.value
  )
})
const chartData = computed(() => {
  var data: any = {
    datasets: [
      {
        okrx: props.okrx,
        label: 'Waypoints',
        backgroundColor: '#9b9b9b',
        borderColor: '#9b9b9b',
        borderWidth: 1,
        lineTension: 0,
        data: okrxWaypointData.value,
        fill: false,
        pointBackgroundColor: 'transparent',
        pointRadius: 0.01,
        pointHoverRadius: 4,
        stepped: 'middle',
        type: 'line'
      },
      {
        barPercentage: 1,
        categoryPercentage: 1,
        type: 'bar',
        borderColor: '#6189DA',
        minBarLength: 2,
        data: okrxEntryData.value,
        backgroundColor: okrxEntryData.value.map((i: any) => i.color),
        pointBackgroundColor: returnSegmentBorderColor,
        pointBorderColor: returnSegmentBorderColor
      }
    ]
  }

  if (props.okrx.enable_lower_upper_limits && props.okrx.frequency == Frequency.Daily) {
    var lower_limits: Array<object> = []
    okrxWaypointData.value.map((i: any) => {
      var item: any = {
        y: null,
        x: i.x
      }
      if (i.y) {
        item.y = props.okrx.lower_limit
      }
      lower_limits.push(item)
    })

    data.datasets.push({
      label: 'Lower Limit',
      backgroundColor: (context: any) => {
        const chart = context.chart
        const { ctx, chartArea } = chart

        if (!chartArea) {
          // This case happens on initial chart load
          return
        }
        return getGradient(ctx, chartArea)
      },
      borderColor: '#98c7fd',
      borderWidth: 1,
      lineTension: 0,
      data: lower_limits,
      pointBackgroundColor: 'transparent',
      pointRadius: 0.01,
      pointHoverRadius: 4,
      fill: '-1'
    })

    var upper_limits: any = []
    okrxWaypointData.value.map((i: any) => {
      var item: any = {
        y: null,
        x: i.x
      }
      if (i.y) {
        item.y = props.okrx.upper_limit
      }
      upper_limits.push(item)
    })
    data.datasets.push({
      label: 'Upper Limit',
      backgroundColor: (context: any) => {
        const chart = context.chart
        const { ctx, chartArea } = chart

        if (!chartArea) {
          // This case happens on initial chart load
          return
        }
        return getGradient(ctx, chartArea)
      },
      borderColor: '#2D8FFF',
      borderWidth: 1,
      lineTension: 0,
      data: upper_limits,
      pointBackgroundColor: 'transparent',
      pointRadius: 0.01,
      pointHoverRadius: 4,
      fill: '-1'
    })
  }

  return data
})
const chartOptions = computed(() => ({
  maintainAspectRatio: false,
  animation: false,
  responsive: true,
  chartArea: {
    backgroundColor: '#f3f7fa'
  },
  legend: {
    position: 'bottom'
  },
  tooltips: {
    mode: 'index',
    intersect: false
  },
  hover: {
    mode: 'nearest',
    intersect: true
  },
  scales: {
    x: {
      type: 'time',
      time: {
        isoWeekday: true,
        displayFormats: {
          week: 'MMM dd, yyyy'
        },
        tooltipFormat: 'MMM dd, yyyy'
      },
      grid: {
        display: false
      },
      stacked: true
    },
    y: {
      display: true,
      max: maximumY.value,
      ticks: {
        beginAtZero: true,
        stepSize: 5
      }
    }
  },
  plugins: {
    legend: {
      position: 'bottom',
      display: false
    },
    tooltip: {
      enabled: false,
      external: useTooltip().externalTooltipHandler
    }
  }
}))
const maximumY = computed(() => {
  var max = 5
  okrxWaypoints.value.map((okrx_waypoint) => {
    if (props.okrx.frequency == Frequency.Daily) {
      const daily_targets = okrx_waypoint.daily_targets

      daily_targets?.map((target) => {
        max =
          max <= useFloat().customParseFloat(target.value)
            ? useFloat().customParseFloat(target.value) + 5
            : max
      })
    } else {
      max =
        max <= useFloat().customParseFloat(okrx_waypoint.value)
          ? useFloat().customParseFloat(okrx_waypoint.value) + 5
          : max
    }
  })

  okrxEntryData.value.map((progress: any) => {
    if (max <= progress.y) {
      max = progress.y + 5
    }
  })

  if (props.okrx.enable_lower_upper_limits) {
    if (max <= props.okrx.upper_limit) {
      max = props.okrx.upper_limit + 5
    }
  }

  return max
})

// functions
function returnSegmentBorderColor(ctx: any) {
  return ctx.p1.raw.color
}
function getToleranceAttributes(okrx_entry: OkrxEntry | any, target: DailyTarget) {
  const tolerance = useOkrxTolerance().getTolerance(props.okrx, okrx_entry.value, target.value)
  const color = useOkrxTolerance().getToleranceClasses(props.okrx, tolerance).color

  if (new Date().getTime() < parseISO(okrx_entry.date).getTime()) {
    return { target_value: target.value, color: '#d7d7d7' }
  } else if (target.value == 0) {
    return { target_value: 0, color: '#d7d7d7' }
  } else {
    return { color, target_value: target.value, tolerance, operator: props.okrx.operator }
  }
}
function getGradient(ctx: any, chartArea: any) {
  let width, height, gradient
  const chartWidth = chartArea.right - chartArea.left
  const chartHeight = chartArea.bottom - chartArea.top
  if (!gradient || width !== chartWidth || height !== chartHeight) {
    // Create the gradient because this is either the first render
    // or the size of the chart has changed
    width = chartWidth
    height = chartHeight
    gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top)
    gradient.addColorStop(1, '#cfe5ff')
    gradient.addColorStop(0, 'white')
  }

  return gradient
}
</script>
