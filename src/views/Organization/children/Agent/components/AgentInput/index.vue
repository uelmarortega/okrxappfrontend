<template>
  <div class="mb-[80px] flex items-end gap-2 p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-black-800">
    <textarea
      ref="textareaRef"
      v-model="text"
      rows="1"
      :disabled="disabled"
      :placeholder="loading ? 'Connecting to MCP Bridge…' : 'Ask the agent anything…'"
      class="flex-1 resize-none rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-black-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 disabled:opacity-50 disabled:cursor-not-allowed leading-relaxed"
      @input="autoResize"
      @keydown.enter.exact.prevent="submit"
      @keydown.enter.shift.exact="newline"
    />

    <button
      type="button"
      :disabled="disabled || !text.trim()"
      class="shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors"
      @click="submit"
    >
      <svg v-if="!disabled" class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
      </svg>
      <!-- Connecting spinner -->
      <svg v-else-if="loading" class="w-4 h-4 animate-spin text-purple-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
      <!-- Streaming spinner -->
      <svg v-else class="w-4 h-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, nextTick, watch, type PropType } from 'vue'

// stores
import { agentStore } from '@/stores/agent/agent'

defineProps({
  disabled: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
  loading: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
})

const emit = defineEmits<{
  (e: 'submit', text: string): void
}>()

const text = ref('')
const textareaRef = ref<HTMLTextAreaElement>()

watch(
  () => agentStore().isStreaming,
  (streaming) => {
    if (!streaming) nextTick(() => textareaRef.value?.focus())
  },
)

function autoResize() {
  const el = textareaRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = `${Math.min(el.scrollHeight, 200)}px`
}

function newline() {
  text.value += '\n'
  nextTick(autoResize)
}

function submit() {
  const trimmed = text.value.trim()
  if (!trimmed) return
  emit('submit', trimmed)
  text.value = ''
  nextTick(() => {
    if (textareaRef.value) {
      textareaRef.value.style.height = 'auto'
    }
  })
}
</script>
