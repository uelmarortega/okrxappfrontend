<template>
  <div v-if="session" class="flex items-center justify-center">
    <div v-if="session.status === 'in-progress'" class="__in-progress __report-status">
      In-progress
    </div>
    <div v-if="session.status === 'completed'" class="__completed __report-status">Conducted</div>
    <div v-else-if="session.status === 'stopped'" class="__draft __report-status">Stopped</div>
    <div
      v-else-if="session.status === 'pending'"
      class="__report-status border border-gray-500 bg-gray-300 text-gray-500 dark:text-black-400 dark:bg-black-800 dark:border-gray-600"
    >
      Pending
    </div>
    <div v-else-if="session.status === 'missed'" class="__missed __report-status">Missed</div>
  </div>
  <div v-else class="inline-block __report-status border border-gray-500 bg-gray-300 text-gray-500 dark:text-black-400 dark:bg-black-800 dark:border-gray-600">Pending</div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import { sessionStore } from '@/stores/session/session'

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
    color: #4D11F6;
    border: 1px solid #4D11F6;
    background-color: #4d11f62e;
  }
}
</style>
