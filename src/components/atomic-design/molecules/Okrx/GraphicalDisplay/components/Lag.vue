<template>
  <div :style="{ height: `${height}px` }">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
} from 'chart.js'
import 'chartjs-adapter-date-fns'
import { computed, type PropType } from 'vue'
import { format, isSameDay, parseISO } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

// composables
import useOkrxTolerance from '@/composables/utils/Okrx/Lag/useOkrxTolerance'
import useOkrxWaypoint from '@/composables/utils/Okrx/Lag/useOkrxWaypoint'
import useTooltip from '@/composables/utils/Okrx/Lag/ChartJs/useTooltip'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
)

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  height: {
    type: Number,
    default: 200
  },
  okrxWaypoints: {
    type: Array as PropType<OkrxWaypoint[]>,
    required: true
  },
  okrxEntries: {
    type: Array as PropType<OkrxEntry[]>,
    required: true
  },
})

// computed
const computedOkrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx, props.okrxWaypoints))
const formattedOkrxEntries = computed(() => {
  var entries: any[] = props.okrxEntries

  if (props.okrxEntries.find(i => isSameDay(parseISO(i.date), parseISO(props.okrx.start_date))) == null && props.okrxEntries.length == 0) {
    entries.push({
      value: props.okrx.start_value,
      date: props.okrx.start_date
    })
  }

  if (props.okrxEntries.find(i => isSameDay(parseISO(i.date), new Date)) == null && new Date().getTime() >= parseISO(props.okrx.start_date).getTime()) {
    entries.push({
      value: props.okrx.current_value,
      date: format(new Date, 'yyyy-MM-dd')
    })
  }

  return entries
})
const okrxEntryData = computed(() => {
  return formattedOkrxEntries.value.map((entry) => {
    const current_waypoints = useOkrxWaypoint().getCurrentWaypoints(
      props.okrx,
      computedOkrxWaypoints.value,
      parseISO(entry.date)
    )
    const tolerance_params = useOkrxTolerance().getToleranceParams(
      props.okrx,
      current_waypoints.current_waypoint,
      current_waypoints.target_waypoint,
      parseISO(entry.date)
    )
    const tolerance = useOkrxTolerance().getTolerance(
      props.okrx,
      entry.value,
      tolerance_params.current_target_value
    )
    const color = useOkrxTolerance().getToleranceClasses(
      props.okrx,
      entry.value,
      tolerance_params.current_stretch_target_value,
      tolerance
    ).color
    return {
      y: entry.value,
      x: entry.date,
      color: color,
      tolerance,
      stretch_target: tolerance_params.current_stretch_target_value,
      current_target: tolerance_params.current_target_value
    }
  })
})
const chartData = computed<any>(() => {
  console.log(okrxEntryData.value)
  var data = {
    datasets: [
      {
        okrx: props.okrx,
        lineTension: 0,
        data: okrxEntryData.value,
        fill: false,
        pointBackgroundColor: okrxEntryData.value.map((i) => i.color),
        segment: {
          borderColor: returnSegmentBorderColor,
          backgroundColor: returnSegmentBorderColor
        }
      },
      {
        backgroundColor: '#6189DA',
        borderColor: '#6189DA',
        lineTension: 0,
        data: computedOkrxWaypoints.value.map((i) => ({
          y: i.value,
          x: i.date,
          name: i.name
        })),
        fill: false
      }
    ]
  }

  if (props.okrx.enable_stretch_target) {
    data.datasets.push({
      backgroundColor: '#c151f5',
      borderColor: '#c151f5',
      lineTension: 0,
      data: computedOkrxWaypoints.value.filter(i => i.stretch_target).map((i) => ({
        y: i.stretch_target,
        x: i.date,
        name: i.name
      })),
      fill: false
    })
  }

  return data
})
const chartOptions = computed<any>(() => ({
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
        unit: 'day',
        displayFormats: {
          week: 'MMM dd, yyyy'
        }
      }
    },
    y: {
      display: true,
      ticks: {
        beginAtZero: true
      },
      gridLines: {
        display: false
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

// methods
function returnSegmentBorderColor(ctx: any) {
  return ctx.p1.raw.color
}
</script>
