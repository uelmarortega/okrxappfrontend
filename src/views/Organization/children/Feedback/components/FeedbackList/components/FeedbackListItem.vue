<template>
  <div class="flex items-start space-x-4">
    <!-- Vote Buttons -->
    <div class="flex flex-col items-center justify-center bg-gray-50 rounded-lg p-2 border border-gray-200 min-w-[60px]">
      <button 
        @click="feedbackStore.upvoteFeedback(item.id)" 
        class="focus:outline-none transition-colors"
        :class="item.userVote === 'up' ? 'text-blue-600' : 'text-gray-400 hover:text-blue-600'"
        title="Upvote"
      >
        <Fa :icon="['fal', 'chevron-up']" class="text-lg" />
      </button>
      <span class="font-bold my-1" :class="{
        'text-blue-600': item.userVote === 'up',
        'text-red-600': item.userVote === 'down',
        'text-gray-700': item.userVote === 'none' || !item.userVote
      }">{{ item.votes }}</span>
      <button 
        @click="feedbackStore.downvoteFeedback(item.id)" 
        class="focus:outline-none transition-colors"
        :class="item.userVote === 'down' ? 'text-red-600' : 'text-gray-400 hover:text-red-600'"
        title="Downvote"
      >
        <Fa :icon="['fal', 'chevron-down']" class="text-lg" />
      </button>
    </div>

    <!-- Main Content -->
    <div class="flex-1">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <span class="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">{{ item.id }}</span>
          <span 
            class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
            :class="item.type === 'bug' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'"
          >
            {{ item.type === 'bug' ? 'Bug' : 'Feature' }}
          </span>
          <p class="text-sm font-medium text-blue-600 truncate">{{ item.title }}</p>
        </div>
        <div class="flex items-center space-x-4">
          <span class="text-sm text-gray-500">{{ formatDate(item.createdAt) }}</span>
          <select 
            :value="item.status"
            @change="updateStatus(item.id, $event)"
            class="text-sm border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            :class="{
              'bg-yellow-50 text-yellow-800': item.status === 'open',
              'bg-blue-50 text-blue-800': item.status === 'in_progress',
              'bg-green-50 text-green-800': item.status === 'resolved',
              'bg-gray-50 text-gray-800': item.status === 'closed'
            }"
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>
      
      <div class="mt-2 text-sm text-gray-600 prose prose-sm max-w-none" v-html="item.description">
      </div>

      <!-- Screenshot Display -->
      <div v-if="item.screenshot" class="mt-4">
        <p class="text-sm font-medium text-gray-700 mb-2">Attached Screenshot:</p>
        <div class="border border-gray-200 rounded-md overflow-hidden bg-gray-50 max-w-2xl cursor-pointer" @click="$emit('open-image', item.screenshot)">
          <img :src="item.screenshot" alt="Feedback screenshot" class="w-full h-auto max-h-64 object-contain hover:opacity-90 transition-opacity" />
        </div>
      </div>

      <!-- Comments Toggle -->
      <div class="mt-4">
        <button 
          @click="toggleComments" 
          class="text-sm text-gray-500 hover:text-blue-600 flex items-center space-x-1 focus:outline-none"
        >
          <Fa :icon="['fal', 'comment']" />
          <span>{{ item.comments.length }} Comments</span>
          <Fa :icon="isCommentsExpanded ? ['fal', 'chevron-up'] : ['fal', 'chevron-down']" class="text-xs ml-1" />
        </button>
      </div>

      <!-- Comments Section -->
      <div v-if="isCommentsExpanded" class="mt-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div v-if="item.comments.length > 0" class="space-y-4 mb-4">
          <div v-for="comment in item.comments" :key="comment.id" class="flex space-x-3">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                {{ comment.author.charAt(0).toUpperCase() }}
              </div>
            </div>
            <div class="flex-1 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
              <div class="flex items-center justify-between mb-1">
                <span class="text-sm font-medium text-gray-900">{{ comment.author }}</span>
                <span class="text-xs text-gray-500">{{ formatDate(comment.createdAt) }}</span>
              </div>
              <p class="text-sm text-gray-700">{{ comment.text }}</p>
            </div>
          </div>
        </div>
        <div v-else class="text-sm text-gray-500 mb-4 italic">
          No comments yet. Be the first to share your thoughts!
        </div>

        <!-- Add Comment Input -->
        <div class="flex space-x-3">
          <input 
            v-model="newCommentText" 
            type="text" 
            placeholder="Add a comment..." 
            class="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
            @keyup.enter="postComment"
          />
          <button 
            @click="postComment"
            :disabled="!newCommentText"
            class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { feedbackStore as useFeedbackStore, type FeedbackStatus, type FeedbackItem } from '@/stores/feedback'
import { format } from 'date-fns'

const props = defineProps<{
  item: FeedbackItem
}>()

const emit = defineEmits<{
  (e: 'open-image', src: string): void
}>()

const feedbackStore = useFeedbackStore()
const isCommentsExpanded = ref(false)
const newCommentText = ref('')

const updateStatus = (id: string, event: Event) => {
  const target = event.target as HTMLSelectElement
  feedbackStore.updateFeedbackStatus(id, target.value as FeedbackStatus)
}

const toggleComments = () => {
  isCommentsExpanded.value = !isCommentsExpanded.value
}

const postComment = () => {
  if (newCommentText.value && newCommentText.value.trim()) {
    feedbackStore.addComment(props.item.id, newCommentText.value.trim())
    newCommentText.value = ''
  }
}

const formatDate = (date: Date | string | number) => {
  if (!date) return ''
  const parsedDate = new Date(date)
  if (isNaN(parsedDate.getTime())) return ''
  return format(parsedDate, 'MMM d, yyyy HH:mm')
}
</script>
