<template>
  <div>
    <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
      <span class="text-primary font-semibold dark:text-white">{{ reporters.length }}</span> Participants
    </div>
    <MemberListView :reporters="reporters" moduleType="retrospective" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// stores
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// relative components
import MemberListView from './components/MemberListView/index.vue'

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  }
})

// computed
const reporters = computed(() => reportOutReporterStore().entries.filter(i => i.reporter_type === 'user' && i.report_out_id === props.schedule.scheduleable_id))
</script>