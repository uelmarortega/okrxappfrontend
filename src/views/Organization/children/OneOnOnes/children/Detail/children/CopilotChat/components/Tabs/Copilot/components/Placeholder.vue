<template>
  <div>
    <div class="flex flex-col items-center justify-center text-center">
      <div>
        <img src="@/assets/images/1on1/copilot/icon-bubble.svg" width="50">
      </div>
      <div class="my-3">
        <h5
          class="text-2xl font-bold bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 bg-clip-text text-transparent dark:text-white">
          Hello, <span class="capitalize">{{ authStore().user?.profile?.first_name }}</span>
        </h5>
        <h6 class="font-medium text-gray-500 text-lg typewriter-animation dark:text-white">
          How can I help you today?
        </h6>
      </div>
      <div class="space-y-2 w-full">
        <button type="button" :disabled="isBusy"
          @click="submit('Please generate a meeting overview based on the Pre-Meeting Insight for me.')"
          class="cursor-pointer block w-full border border-gray-300 text-base text-center text-gray-700 py-2 rounded hover:bg-gray-300 dark:text-white dark:hover:text-gray-900 disabled:bg-gray-200">
          Meeting Overview
        </button>
        <button type="button" :disabled="isBusy" @click="submit('Please generate a conversation guide for me.')"
          class="cursor-pointer block w-full border border-gray-300 text-base text-center text-gray-700 py-2 rounded hover:bg-gray-300 dark:text-white dark:hover:text-gray-900 disabled:bg-gray-200">
          Conversation Guidance
        </button>
        <button type="button" :disabled="isBusy" @click="submit('Please generate possible action items for me.')"
          class="cursor-pointer block w-full border border-gray-300 text-base text-center text-gray-700 py-2 rounded hover:bg-gray-300 dark:text-white dark:hover:text-gray-900 disabled:bg-gray-200">
          Action Items Generator
        </button>
        <button type="button" :disabled="isBusy" @click="submit('Please generate OKRx scoreboard insights for me.')"
          class="cursor-pointer block w-full border border-gray-300 text-base text-center text-gray-700 py-2 rounded hover:bg-gray-300 dark:text-white dark:hover:text-gray-900 disabled:bg-gray-200">
          OKRx Scoreboard Insights
        </button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { chatStore } from '@/stores/chat/chat';
import { ref, computed } from 'vue';
import { authStore } from '@/stores/auth';

// enums
import CompletionStatus from '@/enum/modules/ai/CompletionStatus';

const props = defineProps({
  chatableId: {
    type: Number,
    required: true
  },
  chatableType: {
    type: String,
    default: 'copilot_session'
  }
})

const emits = defineEmits(['created'])

// refs
const form = ref(
  new Form({
    chatable_id: null,
    chatable_type: null,
    message: null
  })
)

const isBusy = computed(() => form.value.busy || chatStore().entries.find(i => i.completion_status == CompletionStatus.InProgress) != null)

// functions
function submit(message: string) {
  form.value.chatable_id = props.chatableId
  form.value.chatable_type = props.chatableType
  form.value.message = message

  if (form.value.message) {
    chatStore()
      .post(form.value)
      .then((data) => {
        setTimeout(() => {
          emits('created', data)
        }, 200)
      })
  }
}
</script>
