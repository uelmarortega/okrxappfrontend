<template>
  <span class="text-danger py-1 px-3 border rounded">
    Stopped
  </span>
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
