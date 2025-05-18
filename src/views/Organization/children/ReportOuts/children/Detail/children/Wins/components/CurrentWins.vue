<template>
  <div class="relative flex flex-col">
    <div class="border-b dark:border-b-gray-600 flex items-center dark:bg-black-800">
      <div class="flex px-3 py-2 items-center">
        <Fa :icon="['fad', 'forward-step']" class="mr-2 dark:text-black-400" />
        <div class="dark:text-black-400">
          Current Wins
        </div>
      </div>
      <div class="flex border dark:border-gray-600 rounded ml-auto mr-3">
        <div class="border-r dark:border-r-gray-600 px-2 dark:text-black-400">
          {{ reportOut.coverage.coverage === 'quarter' ? `Q${quarter}` : reportOut.coverage.month }}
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
          Write Wins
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
import { computed, ref, type PropType, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { Button, Spinner } from 'flowbite-vue';
import { getQuarter, setQuarter, startOfQuarter } from 'date-fns';

// types
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter';
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// stores
import { reportOutWinStore } from '@/stores/report_out/report_out_win';

// common components
import RichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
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
  text: null
}))
const richTextEditor = ref<InstanceType<typeof RichTextEditor>>()
const isLoaded = ref(false)

// computed
const isEditorExpanded = computed(() => sessionStore().meta?.expanded_win == reportOutWin.value?.report_out_win_id)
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
      return startOfQuarter(date)
    case 'month':
      var coverage_month = new Date(`${props.reportOut.coverage.month} 1, ${props.reportOut.coverage.year}`)
      return coverage_month
  }
  return
})

// methods
function fetch() {
  isLoaded.value = false
  reportOutWinStore().get({
    params: {
      report_out_reporter_id: props.reportOutReporter.report_out_reporter_id,
      is_previous: 0
    },
  })
    .finally(() => {
      isLoaded.value = true
    })
}
function handleUpdated() {
  if (reportOutWin.value) {
    reportOutWinStore().patch(reportOutWin.value?.report_out_win_id, form.value, null, true)
  }
}
function create() {
  form.value.report_out_reporter_id = props.reportOutReporter.report_out_reporter_id
  form.value.text = null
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

onMounted(() => {
  fetch()
})
onUnmounted(() => {
  window.removeEventListener('keydown', minimize)
})

watch(() => isEditorExpanded.value, () => {
  if (isEditorExpanded.value) {
    // add esc key listener
    window.addEventListener('keydown', minimize)
  }
}, { immediate: true })

watch(() => reportOutWin.value?.text, () => {
  if (reportOutWin.value) {
    form.value.text = reportOutWin.value.text
  }
}, { immediate: true })
watch(() => reportOutWin.value, () => {
  if (reportOutWin.value?.text == undefined && reportOutWin.value) {
    reportOutWinStore().find(reportOutWin.value.report_out_win_id, {}, null, true)
  }
}, { immediate: true })
watch(() => [props.reportOutReporter.reporter_id, props.reportOutReporter.reporter_type], () => {
  fetch()
})
</script>