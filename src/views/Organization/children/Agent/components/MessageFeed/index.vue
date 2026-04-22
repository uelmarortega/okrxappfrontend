<template>
  <div ref="feedRef" class="flex-1 overflow-y-auto px-4 py-6 space-y-4 scroll-smooth">
    <template v-if="messages.length === 0">
      <div class="flex flex-col items-center justify-center min-h-full text-center py-12 px-4">
        <div class="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center mb-5 shadow-xl shadow-purple-500/30">
          <Fa :icon="['fas', 'sparkles']" class="w-10 h-10 text-white" />
          <span class="absolute inset-0 rounded-2xl bg-purple-400/20 animate-ping" style="animation-duration: 2.5s" />
        </div>
        <h2 class="font-semibold text-gray-800 dark:text-gray-100 text-xl">How can I help you today?</h2>
        <p class="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md">
          Ask me anything about your OKRs, scoreboards, sessions, tasks, or team — I can pull live data and help you make sense of it.
        </p>

        <!-- Connecting indicator -->
        <div v-if="status === 'connecting'" class="mt-6 flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
          <svg class="w-3.5 h-3.5 animate-spin shrink-0 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          Connecting to MCP Bridge…
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-8 w-full max-w-xl">
          <button
            v-for="prompt in suggestedPrompts"
            :key="prompt.text"
            type="button"
            :disabled="status !== 'ready'"
            class="group flex items-start gap-3 p-3 text-left rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black-800 hover:border-purple-300 dark:hover:border-purple-700 hover:shadow-md hover:shadow-purple-500/5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-gray-200 dark:disabled:hover:border-gray-700 disabled:hover:shadow-none"
            @click="$emit('prompt', prompt.text)"
          >
            <div class="shrink-0 w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:bg-purple-100 dark:group-hover:bg-purple-900/50 transition-colors">
              <component :is="prompt.icon" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-xs font-semibold text-gray-700 dark:text-gray-200 leading-snug">{{ prompt.title }}</p>
              <p class="text-xs text-gray-500 dark:text-gray-400 leading-snug mt-0.5">{{ prompt.text }}</p>
            </div>
          </button>
        </div>
      </div>
    </template>

    <template v-for="(message, idx) in messages" :key="idx">
      <!-- User message -->
      <div v-if="message.role === 'user'" class="flex justify-end">
        <div class="max-w-[75%] px-4 py-3 rounded-2xl rounded-tr-sm bg-purple-600 text-white text-sm leading-relaxed whitespace-pre-wrap">
          {{ message.content }}
        </div>
      </div>

      <!-- Assistant message -->
      <div v-else-if="message.role === 'assistant' && (message.content || message.okrxIds?.length || isLastAssistant(idx))" class="flex items-start gap-3">
        <div class="shrink-0 w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center">
          <svg class="w-4 h-4 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        <div class="flex-1 min-w-0">
          <div class="min-h-8 flex flex-col justify-center">
            <div
              v-if="message.content"
              class="prose prose-sm dark:prose-invert max-w-none text-gray-800 dark:text-gray-200 leading-relaxed mt-[-10px]"
            >
              <VueMarkdown :source="stripIncompleteAnchor(message.content!)" :options="mdOptions" :plugins="mdPlugins" />
            </div>
            <span v-if="message.content && isStreaming && isLastAssistant(idx)" class="inline-block w-1.5 h-4 bg-purple-500 ml-0.5 animate-pulse align-middle" />
            <div v-else-if="!message.content && isStreaming && isLastAssistant(idx)" class="flex gap-1 mt-3">
              <span class="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style="animation-delay: 0ms" />
              <span class="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style="animation-delay: 150ms" />
              <span class="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style="animation-delay: 300ms" />
            </div>
          </div>
          <!-- OKRx cards embedded in the assistant response -->
          <div v-if="message.okrxIds?.length" class="flex flex-col gap-2 mt-3">
            <template v-for="okrxId in message.okrxIds" :key="okrxId">
              <OkrxBrainstorm
                v-if="okrxEntries.find((e) => e.okrx_id === okrxId)"
                :okrx="okrxEntries.find((e) => e.okrx_id === okrxId)!"
              />
            </template>
          </div>
        </div>
      </div>

      <!-- Tool result message -->
      <div v-else-if="message.role === 'tool'" class="flex items-start gap-3">
        <div class="shrink-0 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
          <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div class="flex-1 min-w-0 mt-3">
          <details class="group">
            <summary class="min-h-8 cursor-pointer text-xs text-gray-500 dark:text-gray-400 font-medium select-none list-none flex items-center gap-1">
              <svg class="w-3 h-3 transition-transform group-open:rotate-90" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
              </svg>
              Tool result: <span class="font-semibold text-gray-600 dark:text-gray-300">{{ message.name }}</span>
            </summary>
            <pre class="mt-2 p-3 rounded-lg bg-gray-50 dark:bg-black-700 text-xs text-gray-700 dark:text-gray-300 overflow-x-auto whitespace-pre-wrap break-words">{{ message.content }}</pre>
          </details>
        </div>
      </div>
    </template>

    <!-- Active tool call badges -->
    <div v-if="activeToolCalls.length > 0" class="flex flex-col gap-2 pl-11">
      <ToolCallBadge
        v-for="tc in activeToolCalls"
        :key="tc.id"
        :toolName="tc.name"
      />
    </div>

    <!-- Error banner -->
    <div v-if="error" class="mx-auto max-w-lg mt-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm flex items-start gap-2">
      <svg class="w-4 h-4 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
      </svg>
      {{ error }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, nextTick, h } from 'vue'
import VueMarkdown from 'vue-markdown-render'

// stores
import { agentStore } from '@/stores/agent/agent'
import { okrxStore } from '@/stores/okrx/okrx'

// relative components
import ToolCallBadge from '../ToolCallBadge/index.vue'
import OkrxBrainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/index.vue'

defineEmits<{
  (e: 'prompt', text: string): void
}>()

const mdOptions = { linkify: true, html: true }

const mdPlugins = [
  (md: any) => {
    const defaultRender =
      md.renderer.rules.link_open ||
      ((tokens: any, idx: any, options: any, _env: any, self: any) =>
        self.renderToken(tokens, idx, options))

    md.renderer.rules.link_open = (tokens: any, idx: any, options: any, env: any, self: any) => {
      tokens[idx].attrSet('target', '_blank')
      tokens[idx].attrSet('rel', 'noopener noreferrer')
      return defaultRender(tokens, idx, options, env, self)
    }
  },
]

const store = agentStore()
const messages = computed(() => store.messages)
const activeToolCalls = computed(() => store.activeToolCalls)
const isStreaming = computed(() => store.isStreaming)
const status = computed(() => store.status)
const error = computed(() => store.error)
const okrxEntries = computed(() => okrxStore().entries)

// While streaming, the LLM may emit a partial <a href="..."> before the closing
// </a> arrives. Strip from the last unclosed <a to the end so markdown-it never
// sees a broken HTML tag mid-stream.
function stripIncompleteAnchor(content: string): string {
  const lastOpen = content.lastIndexOf('<a')
  if (lastOpen === -1) return content
  const tail = content.slice(lastOpen)
  return tail.includes('</a>') ? content : content.slice(0, lastOpen)
}

const feedRef = ref<HTMLElement>()

const iconSvg = (d: string) =>
  h(
    'svg',
    { class: 'w-4 h-4', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' },
    [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d })],
  )

const suggestedPrompts = [
  {
    title: 'My scoreboards',
    text: 'Show me my active scoreboards',
    icon: () => iconSvg('M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'),
  },
  {
    title: 'All my OKRx',
    text: 'Show all of my OKRx',
    icon: () => iconSvg('M11 3.055A9.001 9.001 0 1020.945 13H11V3.055zM20.488 9H15V3.512A9.025 9.025 0 0120.488 9z'),
  },
  {
    title: "Today's priorities",
    text: 'What are my priorities for today?',
    icon: () => iconSvg('M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'),
  },
  {
    title: 'Upcoming sessions',
    text: 'What sessions do I have this week?',
    icon: () => iconSvg('M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'),
  },
  {
    title: 'My huddles',
    text: 'Which huddles am I part of?',
    icon: () => iconSvg('M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'),
  },
  {
    title: 'Team members',
    text: 'Who are the members of my organization?',
    icon: () => iconSvg('M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'),
  },
  {
    title: 'Draft a new OKRx',
    text: 'Help me create a new OKRx with xFactors',
    icon: () => iconSvg('M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'),
  },
  {
    title: 'Overdue 1:1s',
    text: 'Which 1:1s in my organization are overdue?',
    icon: () => iconSvg('M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'),
  },
]

function isLastAssistant(idx: number) {
  return idx === messages.value.length - 1
}

function scrollToBottom() {
  nextTick(() => {
    const el = feedRef.value
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  })
}

watch(
  () => messages.value.length,
  () => scrollToBottom(),
)

watch(
  () => messages.value[messages.value.length - 1]?.content,
  () => scrollToBottom(),
)
</script>
