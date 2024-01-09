<template>
  <button
    class="mr-2 whitespace-nowrap py-[0.30rem] px-[0.6rem] text-[12px] w-full border border-danger text-danger focus:ring-red-300 focus:outline-none focus:ring-2 rounded text-center">
    <Fa class="mr-2" :icon="['fal', 'circle-stop']" />
    Stopped
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { Session } from '@/types/Session/Session'

defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})
</script>
