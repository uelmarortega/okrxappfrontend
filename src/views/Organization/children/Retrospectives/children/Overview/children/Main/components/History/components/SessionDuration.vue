<template>
  <div v-if="stopwatch" class="dark:text-black-400">
    {{ useDateFormatter().humanReadableTimeStringV2(stopwatch.time_run_in_milliseconds, '--') }}
  </div>
  <div v-else class="capitalize dark:text-black-400"> no duration</div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import { sessionStore } from '@/stores/session/session'
import { timerStore } from '@/stores/timer'
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import TimerType from '@/enum/modules/timer/TimerType'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// computed
const session = computed(() =>
  sessionStore().entries.find(
    (i) =>
      i.sessionable_id == props.retrospective.retrospective_id &&
      i.sessionable_type == 'retrospective'
  )
)
const stopwatch = computed(() =>
  timerStore().entries.find(
    (i) =>
      i.timerable_id == session.value?.session_id &&
      i.timerable_type == 'session' &&
      i.type == TimerType.Stopwatch
  )
)
</script>
