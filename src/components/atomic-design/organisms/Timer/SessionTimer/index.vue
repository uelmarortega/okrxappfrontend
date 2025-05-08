<template>
  <div class="flex items-center" v-if="timer">
    <div class="text-gray-400 mr-3 font-semibold dark:text-black-400">Session Duration</div>
    <div class="text-lg min-w-[80px] dark:text-white">
      <div v-if="timer">
        {{ useTimer().getTimeRunString(timer) }}
      </div>
      <div v-else class="text-gray-400">--:--</div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch } from 'vue'

// enums
import TimerType from '@/enum/modules/timer/TimerType'
import TimerPurpose from '@/enum/modules/timer/TimerPurpose'

// composables
import useTimer from '@/composables/utils/Timer/useTimer'

// stores
import { timerStore } from '@/stores/timer'
import { sessionStore } from '@/stores/session/session'

// computed
const session = computed(() => sessionStore().currentSession)
const timer = computed(() =>
  timerStore().entries.find(
    (i) =>
      i.timerable_id == session.value?.session_id &&
      i.timerable_type == 'session' &&
      i.purpose === TimerPurpose.Default &&
      i.type == TimerType.Stopwatch
  )
)

watch(
  () => session.value?.session_id,
  async () => {
    if (session.value) {
      await timerStore().listen(session.value.session_id, 'session')

      if (!timer.value) {
        sessionStore().find(session.value.session_id, {
          eager_loads: ['stopwatch']
        })
      }
    }
  },
  { immediate: true }
)
</script>
