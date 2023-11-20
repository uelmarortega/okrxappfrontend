<template>
  <div class="text-danger">
    Stopped
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { Session } from '@/types/Session/Session'
import { ref, type PropType } from 'vue'

defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})
</script>
