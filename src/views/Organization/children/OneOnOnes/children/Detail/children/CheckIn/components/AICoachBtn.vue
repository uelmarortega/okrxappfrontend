<template>
  <div>
    <button v-if="!oneOnOneStore().isAICoachingShown" @click="showAiCoaching" class="bg-violet-800 border border-violet-800 text-white hover:bg-violet-900 focus:ring-4 focus:ring-violet-200 rounded focus:outline-none disabled:bg-violet-300 px-2 py-1 text-sm">
      <Fa :icon="['fal', 'eye']" class="mr-2" /> Show AI Coach
    </button>
    <button v-else @click="showAiCoaching" class="text-violet-800 border border-violet-800 hover:bg-violet-800 hover:text-white focus:ring-4 focus:ring-violet-200 rounded focus:outline-none disabled:bg-violet-300 px-2 py-1 text-sm">
      <Fa :icon="['fal', 'eye-slash']" class="mr-2" /> Hide AI Coach
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { Session } from '@/types/Session/Session'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';

defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// function
function showAiCoaching() {
  oneOnOneStore().isAICoachingShown = !oneOnOneStore().isAICoachingShown
}
</script>