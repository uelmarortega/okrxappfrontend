<template>
  <div class="mt-3 rounded-lg border border-gray-200 bg-gray-50/80 p-3">
    <div class="mb-3 flex items-baseline gap-2 text-sm text-gray-900">
      <Fa :icon="['fal', 'comments']" class="text-gray-400" />
      <span class="font-semibold">Discussion</span>
      <span class="text-xs font-normal text-gray-500">
        <template v-if="!initialLoading && chats.length > 0">
          · {{ chats.length }}{{ totalCount != null ? ` / ${totalCount}` : '' }}
          {{ chats.length === 1 ? 'comment' : 'comments' }}
        </template>
        <template v-else-if="!initialLoading">· No comments yet</template>
        <template v-else>· Loading…</template>
      </span>
    </div>
    

    <div v-if="initialLoading" class="mb-3 flex items-center justify-center gap-2 py-6 text-sm text-gray-500">
      <Fa :icon="['fas', 'spinner-third']" class="animate-spin text-gray-400" />
      Loading comments…
    </div>

    <template v-else>
      <div v-if="chats.length > 0" class="mb-3 space-y-4">
        <Comment v-for="comment in chats" :key="comment.chat_id" :comment="comment" />
      </div>

      <p v-else class="mb-3 py-2 text-center text-sm text-gray-500">
        No comments yet. Be the first to comment below.
      </p>
    </template>

    <div v-if="hasMore && !initialLoading" class="mb-3 text-center">
      <button
        type="button"
        class="text-sm font-medium text-blue-600 hover:text-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        :disabled="loadingMore"
        @click="loadMore"
      >
        <Fa
          v-if="loadingMore"
          :icon="['fas', 'spinner-third']"
          class="mr-1.5 inline animate-spin"
        />
        {{ loadingMore ? 'Loading…' : loadMoreLabel }}
      </button>
    </div>

    <div class="border-t border-gray-200 pt-3">
      <AddComment :feedback="feedback" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'

// stores
import { chatStore } from '@/stores/chat/chat'

// types
import type { Chat } from '@/types/Chat/Chat'
import type { Feedback } from '@/stores/feedback'

// relative components
import AddComment from './components/AddComment.vue'
import Comment from './components/Comment.vue'

const PER_PAGE = 2

const props = defineProps<{
  feedback: Feedback
}>()

const busy = ref(false)
const loadingMore = ref(false)
const meta = ref<{
  current_page?: number
  last_page?: number
  total?: number
  to?: number
}>({})

const chats = computed(() => {
  return chatStore().entries
    .filter((chat: Chat) => chat.chatable_id === props.feedback.feedback_id && chat.chatable_type === 'feedback')
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
})

const totalCount = computed(() => meta.value.total)

const loadMoreLabel = computed(() => {
  const total = meta.value.total
  const to = meta.value.to
  if (total != null && to != null && total > to) {
    const remaining = total - to
    return remaining === 1 ? 'Load 1 more comment' : `Load ${remaining} more comments`
  }
  return 'Load more comments'
})

const hasMore = computed(() => {
  const current = meta.value.current_page ?? 1
  const last = meta.value.last_page ?? 1
  return current < last
})

const initialLoading = computed(() => busy.value && chats.value.length === 0)

function getChats(page = 1) {
  if (!props.feedback.feedback_id) return

  const isFirstPage = page === 1
  if (isFirstPage) {
    busy.value = true
  } else {
    loadingMore.value = true
  }

  chatStore()
    .get({
      params: {
        chatable_id: props.feedback.feedback_id,
        chatable_type: 'feedback',
        order: 'chat_id',
        order_direction: 'desc',
        eager_loads: ['user.profile'],
        per_page: PER_PAGE,
        page
      }
    })
    .then((res: { meta?: typeof meta.value }) => {
      if (res?.meta) {
        meta.value = res.meta
      }
    })
    .finally(() => {
      if (isFirstPage) {
        busy.value = false
      } else {
        loadingMore.value = false
      }
    })
}

function loadMore() {
  if (loadingMore.value || !hasMore.value) return
  const nextPage = (meta.value.current_page ?? 1) + 1
  getChats(nextPage)
}

watch(
  () => props.feedback.feedback_id,
  (id) => {
    if (id) {
      meta.value = {}
      getChats(1)
    }
  },
  { immediate: true }
)
</script>
