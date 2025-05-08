<template>
  <div class="flex flex-col h-full">
    <div class="flex gap-2 px-4 py-3 items-center">
      <Ownership v-if="reportOutReporter" :reportOutReporter="reportOutReporter" />

      <div class="flex gap-4">
        <!-- @vue-ignore -->
        <Radio id="referencing_scoreboards" @change="handleChange" class="w-[150px]"
          v-model="form.is_referencing_previous_scoreboards" :value="true" label="Compare to previous" />
        <!-- @vue-ignore -->
        <Radio id="referencing_scoreboards" @change="handleChange" class="w-[120px]"
          v-model="form.is_referencing_previous_scoreboards" :value="false" label="Current only" />
      </div>

      <div class="h-6 border border-left border-gray-500"></div>

      <div class="flex pl-4 items-center gap-4">
        <Radio id="okrx_status" @change="handleOkrxStatusChange" v-model="form.okrx_filter" value="all" label="All" />
        <Radio id="okrx_status" @change="handleOkrxStatusChange" v-model="form.okrx_filter" value="active"
          label="Active" />
        <Radio id="okrx_status" @change="handleOkrxStatusChange" v-model="form.okrx_filter" value="retired"
          label="Retired" />
      </div>
    </div>

    <div class="flex gap-4 grow px-4 pb-4" v-if="reportOutReporter">
      <PreviousWins class="bg-white border rounded flex-1 dark:bg-black-800 dark:border-gray-600" v-if="reportOutReporter.is_referencing_previous_scoreboards"
        :okrxStatus="form.okrx_filter" :reportOut="reportOut" :reportOutReporter="reportOutReporter" />
      <CurrentWins class="bg-white border rounded flex-1 dark:bg-black-800 dark:border-gray-600" :okrxStatus="form.okrx_filter" :reportOut="reportOut"
        :reportOutReporter="reportOutReporter" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { watch, type PropType, ref, computed } from 'vue';
import { Radio } from 'flowbite-vue'

// types
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// stores
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';
import { sessionStore } from '@/stores/session/session';

// relative components
import Ownership from './components/Ownership/index.vue';
import CurrentWins from './components/CurrentScoreboards.vue'
import PreviousWins from './components/PreviousScoreboards.vue'

defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true,
  },
})

// state
const form = ref<Form>(new Form({
  is_referencing_previous_scoreboards: null,
  okrx_filter: 'all',
}))

// computed
const reportOutReporter = computed(() => reportOutReporterStore().entries.find(i => i.report_out_reporter_id === sessionStore().meta?.report_out_reporter_id))

// methods
function handleChange() {
  if (reportOutReporter.value) {
    reportOutReporterStore().patch(reportOutReporter.value.report_out_reporter_id, form.value, null, true)
  }
}

function handleOkrxStatusChange() {
  if (reportOutReporter.value) {
    reportOutReporterStore().patch(reportOutReporter.value.report_out_reporter_id, form.value, null, true)
  }
}

watch(() => reportOutReporter.value?.is_referencing_previous_scoreboards, () => {
  if (reportOutReporter.value) {
    form.value.is_referencing_previous_scoreboards = reportOutReporter.value.is_referencing_previous_scoreboards
  }
}, { immediate: true })

watch(
  () => reportOutReporter.value?.okrx_filter,
  () => form.value.okrx_filter = reportOutReporter.value?.okrx_filter,
  { immediate: true }
)
</script>