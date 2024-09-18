<template>
  <div class="relative flex flex-col">
    <div class="border-b flex items-center">
      <div class="flex px-3 py-2 items-center">
        <Fa :icon="['fad', 'forward-step']" class="mr-2" />
        <div>
          Previous Scoreboards
        </div>
      </div>
      <div class="flex border rounded ml-auto mr-3">
        <div class="border-r px-2">
          Q{{ quarter }}
        </div>
        <div class="px-2">
          {{ year }}
        </div>
      </div>
    </div>
    <div v-if="isLoaded" class="grow relative">
      <PerfectScrollbar class="!absolute w-full h-full pb-[500px] p-4">
        <Brainstorm ref="brainstorm" :query="query" :okrxable-id="okrxableId || 0" :okrxable-type="okrxableType"
          :stateFilter="stateFilter" isIncludeRetired readOnly />
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch, onMounted } from 'vue';
import { endOfQuarter, format, getQuarter, setQuarter, startOfQuarter, subQuarters } from 'date-fns';

// types
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter';
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// stores
import { reportOutWinStore } from '@/stores/report_out/report_out_win';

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
const form = ref<Form>(new Form({
  text: null
}))
const isLoaded = ref(false)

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
const reportOutWin = computed(() => reportOutWinStore().entries.find(i => i.report_out_reporter_id === props.reportOutReporter.report_out_reporter_id && i.is_previous === false))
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
  }
  return new Date
})
const endDate = computed(() => endOfQuarter(startDate.value || new Date))

// methods
function fetch() {
  isLoaded.value = false
  reportOutWinStore().get({
    params: {
      report_out_reporter_id: props.reportOutReporter.report_out_reporter_id,
      is_previous: false
    },
  })
  .finally(() => {
    isLoaded.value = true
  })
}

function stateFilter(okrx: Okrx) {
  const isInDateRange = useOkrx().getIsInDateRange(okrx, startDate.value, endDate.value)

  if (props.okrxStatus === 'all') {
    return isInDateRange
  }

  return isInDateRange && okrx.status === props.okrxStatus
}

onMounted(() => {
  fetch()
})

watch(() => reportOutWin.value?.text, () => {
  if (reportOutWin.value) {
    form.value.text = reportOutWin.value.text
  }
}, { immediate: true })
</script>