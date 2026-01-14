<template>
  <div class="relative">
    <input :disabled="isDisabled" @focus="$emit('showTooltip', tooltipContent)" @blur="$emit('hideTooltip')" @change="submit"
      v-model="form.value" type="text" :class="(isToday ? 'border-primary ' : '') + classes"
      class="p-0 text-sm w-full text-center border border-gray-300 dark:border-gray-600 dark:text-white dark:bg-black-800/50 border-b-0 leading-none disabled:bg-gray-100" />
    <div class="absolute text-center top-full w-full text-[10px] text-gray-600 dark:text-black-400 whitespace-nowrap">
      {{ dayAcronym }} / {{ targetStr }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch, onMounted } from 'vue'
import { format, isSameDay, parseISO } from 'date-fns'

// composables
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType'
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance'

// types
import type { DailyTarget } from '@/types/Okrx/DailyTarget'
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// store
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'
import useStringMath from '@/composables/utils/useStringMath'
import { okrxIntegrationStore } from '@/stores/okrx/okrx_integration'

// enum
import Status from '@/enum/modules/okrx/Status'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  dailyTarget: {
    type: Object as PropType<DailyTarget>,
    required: true
  },
  okrxEntries: {
    type: Object as PropType<OkrxEntry[]>,
    required: true
  }
})

defineEmits(['showTooltip', 'hideTooltip'])

// state
const form = ref<Form>(
  new Form({
    okrx_id: null,
    date: null,
    value: null
  })
)

// computed
const tooltipContent = computed(() => {
  let html = `<div class='font-bold'>${format(
    parseISO(props.dailyTarget.date),
    'iiii, MMMM d'
  )}</div>
    <div class='text-sm'>Target: ${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
    props.okrx.measurement_type,
    props.dailyTarget.value
  )}</div>
    <div class='text-sm'>Progress: <b class='${isUpcomingTarget.value ? 'text-gray-400' : ''
    }' style='color: ${!isUpcomingTarget.value ? toleranceClasses.value.color + '!important' : ''
    }'>${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
      props.okrx.measurement_type,
      okrxEntry.value?.value || 0
    )}</b></div>`

  if (!isUpcomingTarget.value) {
    html += `<div>`
    if (upperLimitExcess.value) {
      html += `<div class='text-xs'>Excess: <b style='color: ${toleranceClasses.value.color
        }!important'>${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
          props.okrx.measurement_type,
          upperLimitExcess.value
        )}</b></div>`
    } else if (tolerance.value > 0) {
      html += `<div class='text-xs'>Tolerance: <b style='color: ${toleranceClasses.value.color
        }!important'>-${Math.round(tolerance.value)}%</b></div>`
    }

    if (props.okrx.enable_lower_upper_limits) {
      html += `<div class='text-xs'>Lower Limit: <b>${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
        props.okrx.measurement_type,
        props.okrx.lower_limit
      )}</b></div>`
      html += `<div class='text-xs'>Upper Limit: <b>${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
        props.okrx.measurement_type,
        props.okrx.upper_limit
      )}</b></div>`
    }
    html += `</div>`
  }

  return html
})
const upperLimitExcess = computed(() => {
  if (props.okrx.enable_lower_upper_limits && okrxEntry.value) {
    const excess = okrxEntry.value.value - props.okrx.upper_limit

    if (excess > 0) {
      return excess
    }
  }
  return
})
const okrxEntry = computed(() =>
  props.okrxEntries.find(
    (entry: OkrxEntry) =>
      entry.okrx_id === props.okrx.okrx_id && entry.date === props.dailyTarget.date
  )
)
const dayAcronym = computed(() => props.dailyTarget.day.substring(0, 1))
const targetStr = computed(() =>
  useOkrxMeasurementType().getValueWithMeasurementTypeStr(
    props.okrx.measurement_type,
    props.dailyTarget.value
  )
)
const isToday = computed(() => isSameDay(new Date(), parseISO(props.dailyTarget.date)))
const tolerance = computed(() => {
  return useOkrxTolerance().getTolerance(props.okrx, form.value.value, props.dailyTarget.value)
})
const toleranceClasses = computed(() => {
  return useOkrxTolerance().getToleranceClasses(props.okrx, tolerance.value)
})
const isUpcomingTarget = computed(() => parseISO(props.dailyTarget.date) > new Date())
const classes = computed(() => {
  if (props.dailyTarget.value) {
    if (isUpcomingTarget.value) {
      return 'text-gray-400'
    } else {
      return toleranceClasses.value?.bg_class + ' text-white'
    }
  }
  return
})

const isDisabled = computed(() => {
  return props.okrx.status === Status.Retired || okrxIntegrationStore().isAlreadyIntegrated(props.okrx.okrx_id)
})

// methods
function submit() {
  if (form.value.value) {
    if (typeof form.value.current_value === 'number') {
      form.value.current_value = form.value.current_value.toString()
    }

    form.value.value = useStringMath().stringMath(form.value.value)

    okrxEntryStore().post(form.value)
    .catch(() => {
      form.value.value = okrxEntry.value?.value
    })
  } else if (okrxEntry.value) {
    okrxEntryStore().delete(okrxEntry.value.okrx_entry_id)
  }
}

onMounted(() => {
  if (okrxEntry.value) {
    form.value.okrx_id = okrxEntry.value.okrx_id
    form.value.date = okrxEntry.value.date
    form.value.value = okrxEntry.value.value
  } else {
    form.value.okrx_id = props.okrx.okrx_id
    form.value.date = props.dailyTarget.date
    form.value.value = null
  }
})

// watch
watch(() => okrxEntry.value, () => {
  if (okrxEntry.value) {
    form.value.okrx_id = okrxEntry.value.okrx_id
    form.value.date = okrxEntry.value.date
    form.value.value = okrxEntry.value.value
  } else {
    form.value.okrx_id = props.okrx.okrx_id
    form.value.date = props.dailyTarget.date
    form.value.value = null
  }
}, { immediate: true, deep: true })
</script>
