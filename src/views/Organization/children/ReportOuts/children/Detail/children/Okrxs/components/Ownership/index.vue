<template>
  <div class="flex gap-3">
    <ButtonGroup @click="handleChange" v-model="form.is_displaying_team_scoreboards" :options="options" size="sm" />

    <HuddleSelector v-if="form.is_displaying_team_scoreboards" :reportOutReporter="reportOutReporter" class="min-w-[200px]" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch } from 'vue';

// types
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter';

// stores
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import HuddleSelector from './components/HuddleSelector.vue'

const props = defineProps({
  reportOutReporter: {
    type: Object as PropType<ReportOutReporter>,
    required: true
  }
})

const options = [
  { label: 'Individual', value: false },
  { label: 'Team', value: true },
]

// state
const form = ref<Form>(new Form({
  is_displaying_team_scoreboards: null
}))

// methods
function handleChange() {
  reportOutReporterStore().patch(props.reportOutReporter.report_out_reporter_id, form.value, null, true)
}

watch(() => props.reportOutReporter.is_displaying_team_scoreboards, () => {
  form.value.is_displaying_team_scoreboards = props.reportOutReporter.is_displaying_team_scoreboards
}, { immediate: true })
</script>