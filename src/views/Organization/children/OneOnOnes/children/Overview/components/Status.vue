<template>
  <div class="flex items-center">
    <div>
      <div v-if="session.status === 'in-progress'" class="__in-progress __report-status">
        In-progress
      </div>
      <div v-if="session.status === 'completed'" class="__completed __report-status">
        Conducted
      </div>
      <div v-else-if="session.status === 'stopped'" class="__draft __report-status">
        Stopped
      </div>
      <div v-else-if="session.status === 'pending'"
        class="__report-status border border-gray-500 bg-gray-300 text-gray-500">
        Pending
      </div>
      <div v-else-if="session.status === 'missed'" class="__missed __report-status">
        Missed
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'

// types
import type { Session } from '@/types/Session/Session'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
})

</script>

<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  width: 100px;

  &.__pending {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }

  &.__draft {
    color: #ffa953;
    border: 1px solid #ffa953;
    background-color: #ffa95333;
  }

  &.__in-progress {
    color: #ffa953;
    border: 1px solid #ffa953;
    background-color: #ffa95333;
  }


  &.__missed {
    color: #ff4e66;
    border: 1px solid #ff4e66;
    background-color: #ffa95333;
  }

  &.__completed {
    color: #1560f6;
    border: 1px solid #1560f6;
    background-color: #1560f633;
  }
}
</style>
