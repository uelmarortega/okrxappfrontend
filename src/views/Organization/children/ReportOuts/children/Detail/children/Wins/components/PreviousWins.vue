<template>
  <div class="relative flex flex-col">
    <div class="border-b dark:border-b-gray-600 flex items-center dark:bg-black-800">
      <div class="flex px-3 py-2 items-center">
        <Fa :icon="['fad', 'backward-step']" class="mr-2 dark:text-black-400" />
        <div class="dark:text-black-400">
          Previous Wins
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
    <div v-if="isLoaded" class="grow dark:bg-black-600">
      <RichTextEditor ref="richTextEditor" v-if="reportOutWin" :debounce="1000" @change="handleUpdated" autoScroll
        applyMaxWidth v-model="form.text" class="h-full dark:text-white dark:bg-black-600"
        :class="isEditorExpanded ? '!fixed w-full left-0 top-0 bg-white z-[100]' : ''">
        <template #appendToolbar>
          <div v-if="form.busy" class="flex mr-5 items-center">
            <Spinner color="purple" class="mr-2" />
            Saving...
          </div>
          <div class="ml-auto">
            <button class="outline-none" @click="expand"
              v-tippy="{ content: isEditorExpanded ? `Minimize Content <span class='bg-black px-1'>esc</span>` : 'Expand Content' }">
              <Fa v-if="!isEditorExpanded" :icon="['fal', 'expand']" />
              <Fa v-else :icon="['fal', 'close']" style="font-size: 25px;" />
            </button>
          </div>
        </template>
      </RichTextEditor>
      <div v-else class="absolute-center">
        <Button @click="create">
          <Fa :icon="['fal', 'pen']" class="mr-2" />
          Write Previous Wins
        </Button>
      </div>
    </div>
    <div v-else class="p-5">
      <LoaderPlaceholder />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch, onUnmounted, nextTick } from 'vue';
import { Button, Spinner } from 'flowbite-vue';
import { format, getQuarter, setQuarter, startOfQuarter, subMonths, subQuarters } from 'date-fns';

// types
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter';
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// stores
import { reportOutWinStore } from '@/stores/report_out/report_out_win';
import { reportOutStore } from '@/stores/report_out/report_out';

// common components
import RichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';
import { sessionStore } from '@/stores/session/session';

const props = defineProps({
  reportOutReporter: {
    type: Object as PropType<ReportOutReporter>,
    required: true,
  },
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true,
  },
})

// state
const form = ref<Form>(new Form({
  text: null,
}))
const richTextEditor = ref<InstanceType<typeof RichTextEditor>>()
const isLoaded = ref(false)

// computed
const isEditorExpanded = computed(() => sessionStore().meta?.expanded_win == reportOutWin.value?.report_out_win_id)
const reportOutWin = computed(() => {
  if (props.reportOutReporter.reference_report_out_id && props.reportOutReporter.is_referencing_previous_report_out_wins) {
    const report_out_user = reportOutReporterStore().entries.find(i => i.report_out_id === props.reportOutReporter.reference_report_out_id && i.reporter_id === props.reportOutReporter.reporter_id && i.reporter_type === props.reportOutReporter.reporter_type)
    if (report_out_user) {
      return reportOutWinStore().entries.find(i => i.report_out_reporter_id === report_out_user.report_out_reporter_id)
    }
  }
  return reportOutWinStore().entries.find(i => i.report_out_reporter_id === props.reportOutReporter.report_out_reporter_id && i.is_previous === true)
})
const previousReportOutId = computed(() => props.reportOutReporter.reference_report_out_id)
const previousReportOut = computed(() => reportOutStore().entries.find(i => i.report_out_id === previousReportOutId.value))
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
      if (props.reportOutReporter.is_referencing_previous_report_out_wins && previousReportOut.value) {
        date.setFullYear(previousReportOut.value.coverage?.year)
        date = setQuarter(date, previousReportOut.value.coverage?.quarter)
      } else {
        date.setFullYear(props.reportOut.coverage?.year)
        date = setQuarter(date, props.reportOut.coverage?.quarter)
        date = subQuarters(date, 1)
      }
      return startOfQuarter(date)
    case 'month':
      var coverage_month = new Date(`${props.reportOut.coverage.month} 1, ${props.reportOut.coverage.year}`)
      var previous_month = subMonths(coverage_month, 1)
      return previous_month
  }
  return new Date
})

// methods
async function fetch() {
  isLoaded.value = false

  if (props.reportOutReporter.reference_report_out_id && props.reportOutReporter.is_referencing_previous_report_out_wins) {
    await reportOutStore().listen(props.reportOutReporter.reference_report_out_id)
    await reportOutReporterStore().get({
      params: {
        report_out_id: props.reportOutReporter.reference_report_out_id,
        reporter_id: props.reportOutReporter.reporter_id,
        reporter_type: props.reportOutReporter.reporter_type,
        eager_loads: ['reportOut', 'reportOutWin'],
        is_previous: 0
      },
      use_fetch_history: true
    })
  } else {
    await reportOutWinStore().get({
      params: {
        report_out_reporter_id: props.reportOutReporter.report_out_reporter_id,
        is_previous: 1
      },
      use_fetch_history: true
    })
  }
  isLoaded.value = true
}
function handleUpdated() {
  if (reportOutWin.value) {
    reportOutWinStore().patch(reportOutWin.value?.report_out_win_id, form.value, null, true)
  }
}
function create() {
  form.value.text = null
  form.value.is_previous = true
  form.value.report_out_reporter_id = props.reportOutReporter.report_out_reporter_id
  reportOutWinStore().post(form.value)
}
function expand() {

  if (!isEditorExpanded.value) {
    sessionStore().setMeta({ expanded_win: reportOutWin.value?.report_out_win_id })
  } else {
    sessionStore().setMeta({ expanded_win: null })
  }

  nextTick(() => {
    richTextEditor.value?.focus(true)
  })
}
function minimize(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    sessionStore().setMeta({ expanded_win: null })
    window.removeEventListener('keydown', minimize)
  }
}

onUnmounted(() => {
  window.removeEventListener('keydown', minimize)
})

watch(() => isEditorExpanded.value, () => {
  if (isEditorExpanded.value) {
    // add esc key listener
    window.addEventListener('keydown', minimize)
  }
}, { immediate: true })

watch(() => props.reportOutReporter.report_out_reporter_id, () => {
  fetch()
}, { immediate: true })
watch(() => reportOutWin.value, () => {
  if (reportOutWin.value?.text == undefined && reportOutWin.value) {
    reportOutWinStore().find(reportOutWin.value.report_out_win_id, {}, null, true)
  }
}, { immediate: true })
watch(() => reportOutWin.value?.text, () => {
  if (reportOutWin.value) {
    form.value.text = reportOutWin.value.text
  }
}, { immediate: true })
</script>