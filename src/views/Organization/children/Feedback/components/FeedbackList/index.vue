<template>
  <div class="bg-white shadow overflow-hidden sm:rounded-md">
    <ul class="divide-y divide-gray-200">
      <li v-if="feedbacks.length === 0" class="p-6 text-center text-gray-500">
        No feedback found matching the selected filters.
      </li>
      <li v-for="item in feedbacks" :key="item.id" class="p-6 hover:bg-gray-50 transition-colors">
        <FeedbackListItem :item="item" @open-image="$emit('open-image', $event)" />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { FeedbackItem } from '@/stores/feedback'
import FeedbackListItem from './components/FeedbackListItem.vue'

defineProps<{
  feedbacks: FeedbackItem[]
}>()

defineEmits<{
  (e: 'open-image', src: string): void
}>()
</script>
