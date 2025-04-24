<template>
  <div class="flex flex-col h-full">
    <div class="flex gap-4 px-4 py-3">
      <!-- @vue-ignore -->
      <Radio @change="handleChange" class="w-[170px] dark:text-black-400" v-model="form.is_referencing_previous_report_out_wins"
        :value="true" label="Compare to previous" />
      <!-- @vue-ignore -->
      <Radio @change="handleChange" class="block dark:text-black-400" v-model="form.is_referencing_previous_report_out_wins" :value="false"
        label="Current only" />
    </div>

    <div class="flex gap-4 grow px-4 pb-4" v-if="reportOutReporter">
      <PreviousWins :key="reportOutReporter.report_out_reporter_id" class="bg-white border rounded flex-1 dark:bg-black-800 dark:border-gray-600" v-if="reportOutReporter.is_referencing_previous_report_out_wins" :reportOut="reportOut" :reportOutReporter="reportOutReporter" />
      <CurrentWins :key="reportOutReporter.report_out_reporter_id" class="bg-white border rounded flex-1 dark:bg-black-800 dark:border-gray-600" :reportOut="reportOut" :reportOutReporter="reportOutReporter" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch, computed } from 'vue';
import { Radio } from 'flowbite-vue'

// types
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// stores
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';
import { sessionStore } from '@/stores/session/session';

// relative components
import CurrentWins from './components/CurrentWins.vue'
import PreviousWins from './components/PreviousWins.vue'

defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true,
  },
})

// state
const form = ref(new Form({
  is_referencing_previous_report_out_wins: null
}))

// computed
const reportOutReporter = computed(() => reportOutReporterStore().entries.find(i => i.report_out_reporter_id === sessionStore().meta?.report_out_reporter_id))

// methods
function handleChange() {
  if (reportOutReporter.value) {
    reportOutReporterStore().patch(reportOutReporter.value.report_out_reporter_id, form.value, null, true)
  }
}

watch(() => reportOutReporter.value?.is_referencing_previous_report_out_wins, () => {
  if (reportOutReporter.value) {
    form.value.is_referencing_previous_report_out_wins = reportOutReporter.value.is_referencing_previous_report_out_wins
  }
}, { immediate: true })
</script>