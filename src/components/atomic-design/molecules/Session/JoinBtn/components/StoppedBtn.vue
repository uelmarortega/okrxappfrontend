<template>
  <div>
    <div class="__stopped __report-status">
      <Fa class="mr-2" :icon="['fal', 'circle-stop']" />
      Completed
    </div>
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

<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  text-transform: capitalize;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

  &.__stopped {
    color: #ff4e66;
    border: 1px solid #ff4e66;
    background-color: #ffa95333;
  }
}
</style>