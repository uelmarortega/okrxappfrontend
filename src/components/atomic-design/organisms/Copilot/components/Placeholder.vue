<template>
  <div class="h-full relative px-3 bg-white pt-5 dark:bg-black-800">
    <div>
      <div class="flex flex-col items-center justify-center text-center">
        <div>
          <img src="@/assets/images/1on1/copilot/icon-bubble.svg" width="100">
        </div>

        <div class="my-10">
          <div
            class="text-2xl font-bold bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 bg-clip-text text-transparent dark:text-white">
            Hello, <span class="capitalize">{{ authStore().user?.profile?.first_name }}</span>
          </div>
          <div class="font-medium text-gray-500 text-lg typewriter-animation dark:text-black-400">
            How can I help you today?
          </div>
        </div>

        <div :class="{ 'opacity-5': isBusy }" class="space-y-4 w-full">
          <div @click="submit('Please generate a meeting overview based on the Pre-Meeting Insight for me.')"
            class="cursor-pointer block w-full border border-gray-300 text-center text-gray-700 py-4 rounded hover:bg-gray-100 dark:text-black-400 dark:border-gray-600 dark:hover:bg-black-700">
            Meeting Overview
          </div>

          <div @click="submit('Please generate a conversation guide for me.')"
            class="cursor-pointer block w-full border border-gray-300 text-center text-gray-700 py-4 rounded hover:bg-gray-100 dark:text-black-400 dark:border-gray-600 dark:hover:bg-black-700">
            Conversation Guidance
          </div>

          <div @click="submit('Please generate possible action items for me.')"
            class="cursor-pointer block w-full border border-gray-300 text-center text-gray-700 py-4 rounded hover:bg-gray-100 dark:text-black-400 dark:border-gray-600 dark:hover:bg-black-700">
            Action Items Generator
          </div>

          <div @click="submit('Please generate OKRx scoreboard insights for me.')"
            class="cursor-pointer block w-full border border-gray-300 text-center text-gray-700 py-4 rounded hover:bg-gray-100 dark:text-black-400 dark:border-gray-600 dark:hover:bg-black-700">
            OKRx Scoreboard Insights
          </div>
        </div>
      </div>
    </div>

  </div>
</template>
<script setup lang="ts">
import { authStore } from '@/stores/auth';
import { chatStore } from '@/stores/chat/chat';
import { ref } from 'vue';

const props = defineProps({
  chatableId: {
    type: Number,
    required: true
  },
  chatableType: {
    type: String,
    default: 'copilot_session'
  },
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
const isBusy = ref(false)

// functions
function submit(message: string) {
  form.value.chatable_id = props.chatableId
  form.value.chatable_type = props.chatableType
  form.value.message = message
  isBusy.value = true

  if (!form.value.busy) {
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