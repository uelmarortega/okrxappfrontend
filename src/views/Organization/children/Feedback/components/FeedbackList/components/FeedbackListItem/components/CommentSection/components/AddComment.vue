<template>
  <div>
    <div class="flex items-start space-x-3">
      <div class="flex-shrink-0 mt-1">
        <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-xs">
          Me
        </div>
      </div>
      <div class="min-w-0 flex-1 flex flex-col">
        <div
          class="flex flex-col rounded-lg border border-gray-300 bg-white shadow-sm focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500"
        >
          <RichTextEditor
            v-model="form.message"
            :is-editable="!isBusy"
            placeholder="Write a comment..."
            class="flex-1 overflow-hidden"
          />
        </div>
        <div class="mt-2 flex justify-end">
          <button
            type="button"
            :disabled="!canPost"
            class="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
            @click="postComment"
          >
            <Fa v-if="isBusy" :icon="['fas', 'spinner-third']" class="animate-spin mr-1.5" />
            <Fa v-else :icon="['fal', 'paper-plane']" class="mr-1.5" /> Post
          </button>
        </div>
      </div>
    </div>
    <div class="text-xs text-gray-400 mt-1 ml-11">Use the Post button to submit your comment.</div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// stores
import { chatStore } from '@/stores/chat/chat'

// types
import type { PropType } from 'vue'
import type { Feedback } from '@/stores/feedback'

// common components
import RichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'

const props = defineProps({
  feedback: {
    type: Object as PropType<Feedback>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    chatable_id: null,
    chatable_type: null,
    message: null
  })
)

const isBusy = computed(() => form.value.busy)

function isRichTextEmpty(html: string | null | undefined): boolean {
  if (html == null || html === '') return true
  const stripped = html.replace(/<p>|<\/p>|<br\s*\/?>|&nbsp;|\s/gi, '')
  return stripped.length === 0
}

const canPost = computed(
  () => !isRichTextEmpty(form.value.message as string) && !form.value.busy
)

const postComment = async () => {
  if (!canPost.value) return

  form.value.chatable_id = props.feedback.feedback_id
  form.value.chatable_type = 'feedback'

  try {
    await chatStore().post(form.value)
    form.value.reset()
  } catch (error) {
    console.error('Failed to post comment:', error)
  }
}
</script>
