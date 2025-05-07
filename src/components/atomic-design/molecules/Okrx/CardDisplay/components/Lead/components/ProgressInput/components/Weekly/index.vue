<template>
  <div v-tippy="{ content: tooltipContent, placement: 'left', hideOnClick: false }">
    <div class="grid gap-4 px-2" :class="`grid-cols-${dailyTargets.length}`">
      <DayProgressInput
        v-for="target in dailyTargets"
        :key="target.date"
        :okrx="okrx"
        :daily-target="target"
        :okrxEntries="okrxEntries"
      />
    </div>
    <div class="h-[20px] bg-gray-200 dark:bg-black-800/50 relative">
      <div
        class="bottom-[0px] absolute h-[2px] bg-gray-400 left-[0px] dark:bg-black-400"
        :style="{ width: `${currentTargetProgress}%` }"
      ></div>
      <div
        class="bottom-[0px] absolute h-[2px] left-[0px] transition-all duration-500"
        :class="toleranceClasses.bg_class"
        :style="{ width: `${currentProgress}%` }"
      ></div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { addDays, format, isWithinInterval, parseISO } from 'date-fns'

// types
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// composables
import useOkrxTargetValue from '@/composables/utils/Okrx/Lead/useOkrxTargetValue'
import useOkrxProgress from '@/composables/utils/Okrx/Lead/useOkrxProgress'
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance'

// relative components
import DayProgressInput from './components/DayProgressInput.vue'
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  currentWaypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  },
  okrxEntries: {
    type: Object as PropType<OkrxEntry[]>,
    required: true
  }
})

// computed
const dailyTargets = computed(() => {
  let daily_targets = []
  let start_date = parseISO(props.currentWaypoint.date)
  let end_date = parseISO(props.currentWaypoint.date_to || '')

  while (start_date <= end_date) {
    daily_targets.push({
      day: format(start_date, 'iiiiii'),
      date: format(start_date, 'yyyy-MM-dd')
    })
    start_date = addDays(start_date, 1)
  }

  return daily_targets
})
const tooltipContent = computed(() => {
  const start_date = parseISO(props.currentWaypoint.date)
  const end_date = parseISO(props.currentWaypoint.date_to || '')

  let html = `<div class='font-bold'>${format(start_date, 'MMMM d')} to ${format(
    end_date,
    'MMMM d'
  )}</div>
    <div class='text-sm'>Current Target: ${props.okrx.frequency != null ? props.okrx.operator : ''}${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
      props.okrx.measurement_type,
      currentTargetValue.value
    )}</div>
    <div class='text-sm'>Progress: <b class='${
      isUpcomingTarget.value ? 'text-gray-400' : ''
    }' style='color: ${
      !isUpcomingTarget.value ? toleranceClasses.value.color + '!important' : ''
    }'>${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
      props.okrx.measurement_type,
      currentValue.value || 0
    )}</b></div>`
  return html
})
const currentOkrxEntries = computed(() =>
  props.okrxEntries.filter((entry: OkrxEntry) =>
    isWithinInterval(parseISO(entry.date), {
      start: parseISO(props.currentWaypoint.date),
      end: parseISO(props.currentWaypoint.date_to || '')
    })
  )
)
const isUpcomingTarget = computed(() => {
  const today = new Date()
  const end_date = parseISO(props.currentWaypoint.date)

  return today < end_date
})
const currentValue = computed(() =>
  currentOkrxEntries.value.reduce((acc, entry) => acc + entry.value, 0)
)
const currentProgress = computed(() =>
  useOkrxProgress().getPercentage(currentValue.value, props.currentWaypoint.value)
)
const currentTargetValue = computed(() =>
  useOkrxTargetValue().getCurrentTargetValue(props.okrx, props.currentWaypoint)
)
const currentTargetProgress = computed(() =>
  useOkrxProgress().getPercentage(currentTargetValue.value, props.currentWaypoint.value)
)
const toleranceClasses = computed(() =>
  useOkrxTolerance().getToleranceClasses(
    props.okrx,
    useOkrxTolerance().getTolerance(props.okrx, currentValue.value, currentTargetValue.value),
  )
)
</script>
