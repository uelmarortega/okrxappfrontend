<template>
  <div class="relative flex flex-col">
    <div class="border-b dark:border-b-gray-600 flex items-center">
      <div class="flex px-3 py-2 items-center">
        <Fa :icon="['fad', 'forward-step']" class="mr-2 dark:text-black-400" />
        <div class="dark:text-black-400">
          Previous Scoreboards
        </div>
      </div>
      <div class="flex border dark:border-gray-600 rounded ml-auto mr-3">
        <div class="border-r dark:border-r-gray-600 px-2 dark:text-black-400">
          {{ reportOut.coverage.coverage === 'quarter' ? `Q${quarter}` : format(startDate, 'MMMM') }}
        </div>
        <div class="px-2 dark:text-black-400">
          {{ year }}
        </div>
      </div>
    </div>
    <div class="grow relative">
      <PerfectScrollbar class="!absolute w-full h-full pb-[500px] p-4">
        <Brainstorm ref="brainstorm" :query="query" :okrxable-id="okrxableId || 0" :okrxable-type="okrxableType"
          :stateFilter="stateFilter" isIncludeRetired readOnly />
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue';
import { endOfMonth, endOfQuarter, format, getQuarter, setQuarter, startOfQuarter, subMonths, subQuarters } from 'date-fns';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// types
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter';
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import type { Okrx } from '@/types/Okrx/Okrx';
import useOkrx from '@/composables/utils/Okrx/useOkrx';

const props = defineProps({
  reportOutReporter: {
    type: Object as PropType<ReportOutReporter>,
    required: true,
  },
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true,
  },
  okrxStatus: {
    type: String as PropType<'active' | 'retired' | 'all'>,
    default: 'all'
  }
})

// state
const scrollbar = ref<typeof PerfectScrollbar>()

// computed
const query = computed(() => ({ include_retired: true, date_range: { from: format(startDate.value, 'yyyy-MM-dd'), to: format(endDate.value, 'yyyy-MM-dd') } }))
const okrxableId = computed(() => {
  if (props.reportOutReporter.is_displaying_team_scoreboards) {
    return props.reportOutReporter.huddle_id
  } else {
    return props.reportOutReporter.reporter_id
  }
})
const okrxableType = computed(() => {
  if (props.reportOutReporter.is_displaying_team_scoreboards) {
    return 'huddle'
  } else {
    return props.reportOutReporter.reporter_type || ''
  }
})
const quarter = computed(() => {
  if (startDate.value) {
    return getQuarter(startDate.value)
  }
  return
})

const year = computed(() => {
  if (startDate.value) {
    return startDate.value.getFullYear()
  }
  return

})
const startDate = computed(() => {
  switch (props.reportOut.coverage?.coverage) {
    case 'quarter':
      var date = new Date()
      date.setFullYear(props.reportOut.coverage?.year)
      date = setQuarter(date, props.reportOut.coverage?.quarter)
      date = subQuarters(date, 1)
      return startOfQuarter(date)
    case 'month':
      var coverage_month = new Date(`${props.reportOut.coverage.month} 1, ${props.reportOut.coverage.year}`)
      var previous_month = subMonths(coverage_month, 1)
      return previous_month
  }
  return new Date
})

const endDate = computed(() => {
  switch (props.reportOut.coverage?.coverage) {
    case 'quarter':
      return endOfQuarter(startDate.value)
    case 'month':
      return endOfMonth(startDate.value)
  }
  return new Date
})

// methods
function stateFilter(okrx: Okrx) {
  const isInDateRange = useOkrx().getIsInDateRange(okrx, startDate.value, endDate.value)

  if (props.okrxStatus === 'all') {
    return isInDateRange
  }

  return isInDateRange && okrx.status === props.okrxStatus
}

watch(() => [okrxableType.value, okrxableId.value], () => {
  if (scrollbar.value?.$el) {
    scrollbar.value.$el.scrollTop = 0
  }
})
</script>