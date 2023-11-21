<template>
  <div class="text-danger">
    Stopped
  </div>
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
