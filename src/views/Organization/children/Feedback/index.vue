<template>
  <div class="box-border flex h-full min-h-0 w-full flex-col">
    <div
      class="mx-auto flex w-full max-w-7xl shrink-0 flex-col gap-4 border-b border-gray-200 pb-5 pt-6 sm:flex-row sm:items-end sm:justify-between"
    >
      <div class="space-y-1">
        <h1 class="text-2xl font-bold tracking-tight text-gray-900">Feedback & Bug Reports</h1>
        <p class="text-sm text-gray-500">Manage and track user feedback, feature requests, and bug reports.</p>
      </div>
      
      <div class="flex flex-wrap items-center gap-3">
        <div class="hidden items-center gap-1.5 text-sm font-medium text-gray-500 sm:flex">
          <Fa :icon="['fal', 'filter']" />
          <span>Filter:</span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <select v-model="query.type" class="cursor-pointer rounded-lg border-gray-200 bg-gray-50 py-2 pl-3 pr-8 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-gray-300 hover:bg-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
            <option value="all">All Types</option>
            <option value="bug">Bugs</option>
            <option value="feature_request">Feature Requests</option>
          </select>
          <select v-model="query.status" class="cursor-pointer rounded-lg border-gray-200 bg-gray-50 py-2 pl-3 pr-8 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-gray-300 hover:bg-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
          <select v-model="query.priority" class="cursor-pointer rounded-lg border-gray-200 bg-gray-50 py-2 pl-3 pr-8 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-gray-300 hover:bg-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          <select v-model="query.category" class="cursor-pointer rounded-lg border-gray-200 bg-gray-50 py-2 pl-3 pr-8 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-gray-300 hover:bg-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
            <option value="all">All Categories</option>
            <option value="ui">UI</option>
            <option value="backend">Backend</option>
            <option value="performance">Performance</option>
            <option value="integration">Integration</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
    </div>

    <FeedbackList class="min-h-0 w-full flex-1" :query="query" @open-image="openImage" />

    <!-- Image Modal -->
    <ImageModal v-model="selectedImage" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// relative components
import FeedbackList from './components/FeedbackList/index.vue'
import ImageModal from './components/ImageModal.vue'

const query = ref({
  type: 'all',
  status: 'all',
  priority: 'all',
  category: 'all',
  eager_loads: [
    'screenshotFile',
    'creator',
    'authEmojiReaction'
  ],
  eager_load_counts: ['emojiReactions', 'chats'],
})

const selectedImage = ref<string | null>(null)

const openImage = (src: string) => {
  selectedImage.value = src
}
</script>
