<template>
  <div>
    <Kpis v-if="huddle && isUser" :huddle="huddle" :user-id="currentReportOutReporter?.reporter_id || 0" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, onMounted } from 'vue';
import { useRouter } from 'vue-router';

// stores
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';
import { sessionStore } from '@/stores/session/session';
import { huddleStore } from '@/stores/huddle/huddle';

// custom types
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// enums
import Model from '@/enum/modules/Model';

// module components
import Kpis from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/Kpis/index.vue';

defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  },
})

const router = useRouter()

// computed
const currentReportOutReporter = computed(() => reportOutReporterStore().entries.find((i) => i.report_out_reporter_id === sessionStore().meta?.report_out_reporter_id))
const parentReporter = computed(() => reportOutReporterStore().entries.find(i => i.report_out_reporter_id === currentReportOutReporter.value?.parent_id))
const huddle = computed(() => {
  if (parentReporter.value?.reporter_type === Model.Huddle) {
    return huddleStore().entries.find(i => i.huddle_id === parentReporter.value?.reporter_id)
  }
  return
})
const isUser = computed(() => currentReportOutReporter.value?.reporter_type === Model.User)

onMounted(() => {
  if (!isUser.value) {
    router.push({ name: 'report_outs.wins' })
  }
})

watch(() => [isUser.value], () => {
  if (!isUser.value) {
    router.push({ name: 'report_outs.wins' })
  }
})
</script>