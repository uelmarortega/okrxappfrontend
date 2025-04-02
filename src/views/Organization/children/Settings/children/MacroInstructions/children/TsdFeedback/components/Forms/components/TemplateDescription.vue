<template>
  <div class="dark:text-black-400">
    {{ storedTsdFeedback?.description }}
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'

// relative components
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

const props = defineProps({
  tsdFeedback: {
    type: Object as PropType<TsdFeedback>,
    required: true
  }
})

// computed
const storedTsdFeedback = computed(() => tsdFeedbackStore().entries.find(i => i.tsd_feedback_id == props.tsdFeedback.tsd_feedback_id))
</script>
