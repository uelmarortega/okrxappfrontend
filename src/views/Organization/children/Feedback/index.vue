<template>
  <div class="p-6 max-w-7xl mx-auto">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Feedback & Bug Reports</h1>
      
      <div class="flex space-x-2">
        <select v-model="filterType" class="border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm">
          <option value="all">All Types</option>
          <option value="bug">Bugs</option>
          <option value="feature_request">Feature Requests</option>
        </select>
        <select v-model="filterStatus" class="border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm">
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
        <select v-model="filterPriority" class="border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm">
          <option value="all">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
        <select v-model="filterCategory" class="border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm">
          <option value="all">All Categories</option>
          <option value="ui">UI</option>
          <option value="backend">Backend</option>
          <option value="performance">Performance</option>
          <option value="integration">Integration</option>
          <option value="other">Other</option>
        </select>
      </div>
    </div>

    <FeedbackList :feedbacks="filteredFeedbacks" @open-image="openImage" />

    <!-- Image Modal -->
    <div
      v-if="selectedImage"
      class="fixed inset-0 flex items-center justify-center p-4"
      style="background-color: rgba(0, 0, 0, 0.8); z-index: 9999;"
      @click.self="selectedImage = null"
    >
      <div class="relative max-w-5xl w-full">
        <button
          @click="selectedImage = null"
          class="absolute -top-10 right-0 text-white hover:text-gray-300 focus:outline-none"
        >
          <Fa :icon="['fal', 'times']" class="text-2xl" />
        </button>
        <img :src="selectedImage" alt="Full size screenshot" class="w-full h-auto max-h-[90vh] object-contain rounded-lg shadow-2xl bg-white" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { feedbackStore } from '@/stores/feedback'
import FeedbackList from './components/FeedbackList/index.vue'

const filterType = ref('all')
const filterStatus = ref('all')
const filterPriority = ref('all')
const filterCategory = ref('all')

const selectedImage = ref<string | null>(null)

const filteredFeedbacks = computed(() => {
  let sorted = [...feedbackStore().feedbacks].sort((a, b) => b.votes - a.votes)
  
  return sorted.filter(item => {
    const matchType = filterType.value === 'all' || item.type === filterType.value
    const matchStatus = filterStatus.value === 'all' || item.status === filterStatus.value
    const matchPriority = filterPriority.value === 'all' || item.priority === filterPriority.value
    const matchCategory = filterCategory.value === 'all' || item.category === filterCategory.value
    return matchType && matchStatus && matchPriority && matchCategory
  })
})

const openImage = (src: string) => {
  selectedImage.value = src
}
</script>
