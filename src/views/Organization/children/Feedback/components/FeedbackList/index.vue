<template>
  <div
    class="flex min-h-0 min-w-0 w-full max-w-none flex-1 flex-col"
  >
    <InfiniteScroll
      ref="infiniteScrollRef"
      :query="listQuery"
      :store="feedbackStore()"
      identifier-field="feedback_id"
      :transform-items="sortFeedbacksByVotes"
      class="block h-full min-h-0 w-full min-w-0 max-w-none flex-1"
      loader-class="max-w-7xl mx-auto"
    >
      <template #body="item">
        <div class="max-w-7xl mx-auto last:border-b-0 mb-3 px-4 mt-3">
          <FeedbackListItem
            :feedback="item"
            @open-image="$emit('open-image', $event)"
            @deleted="refreshFeedbackList"
          />
        </div>
      </template>
      <template #noResult>
        <div class="w-full px-6 py-8 text-center text-gray-500 sm:px-8">
          No feedback found matching the selected filters.
        </div>
      </template>
    </InfiniteScroll>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'

// stores
import { feedbackStore } from '@/stores/feedback'

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'

// relative components
import FeedbackListItem from './components/FeedbackListItem/index.vue'

const infiniteScrollRef = ref<InstanceType<typeof InfiniteScroll>>()

const props = defineProps<{
  query: Record<string, any>
}>()

defineEmits<{
  (e: 'open-image', src: string): void
}>()

const listQuery = computed(() => {
  const q = props.query
  return {
    ...q,
    type: q.type === 'all' ? null : q.type,
    status: q.status === 'all' ? null : q.status,
    priority: q.priority === 'all' ? null : q.priority,
    category: q.category === 'all' ? null : q.category,
    per_page: 15
  }
})

function sortFeedbacksByVotes(items: any[]) {
  return [...items].sort(
    (a, b) => (b.emoji_reactions_count || 0) - (a.emoji_reactions_count || 0)
  )
}

function refreshFeedbackList() {
  infiniteScrollRef.value?.reset()
  infiniteScrollRef.value?.fetch()
}

watch(
  () => props.query,
  () => {
    feedbackStore().clear()
  },
  { deep: true, immediate: true, flush: 'sync' }
)

watch(
  () => feedbackStore().refreshKey,
  (val, old) => {
    if (val !== old) {
      refreshFeedbackList()
    }
  }
)
</script>
