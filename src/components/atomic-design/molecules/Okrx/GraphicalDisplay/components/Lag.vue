<template>
  <div class="h-[200px]">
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
import { parseISO } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// store
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'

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
  }
})

// computed
const okrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx))
const okrxEntries = computed<OkrxEntry[]>(() =>
  okrxEntryStore().entries.filter((entry: OkrxEntry) => entry.okrx_id == props.okrx.okrx_id)
)
const okrxEntryData = computed(() => {
  return okrxEntries.value.map((entry) => {
    const current_waypoints = useOkrxWaypoint().getCurrentWaypoints(
      props.okrx,
      okrxWaypoints.value,
      parseISO(entry.date)
    )
    const tolerance_params = useOkrxTolerance().getToleranceParams(
      props.okrx,
      current_waypoints.current_waypoint,
      current_waypoints.target_waypoint,
      parseISO(entry.date)
    )
    const tolerance = useOkrxTolerance().getTolerance(
      tolerance_params.start_value,
      entry.value,
      props.okrx.target_value,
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
        data: okrxWaypoints.value.map((i) => ({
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
      data: okrxWaypoints.value.map((i) => ({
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

// functions
function returnSegmentBorderColor(ctx: any) {
  return ctx.p1.raw.color
}
</script>
