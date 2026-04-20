<template>
  <div class="h-full flex flex-col bg-gradient-to-b from-gray-50 via-gray-50 to-white dark:from-black-900 dark:via-black-900 dark:to-black-800">
    <!-- Header -->
    <div class="relative shrink-0 border-b border-gray-200/80 dark:border-gray-700/80 bg-white/80 dark:bg-black-800/80 backdrop-blur-sm">
      <!-- subtle purple accent line -->
      <div class="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />

      <div class="flex items-center justify-between px-6 py-4">
        <div class="flex items-center gap-3">
          <div class="relative w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Fa :icon="['fas', 'sparkles']" class="w-5 h-5 text-white" />
            <span
              v-if="status === 'ready'"
              class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-white dark:border-black-800"
            />
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-base font-semibold text-gray-900 dark:text-white leading-tight">OKRx Agent</h1>
              <span class="text-[10px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">Beta</span>
            </div>
            <p class="text-xs text-gray-500 dark:text-gray-400 leading-tight mt-0.5">
              <span v-if="status === 'connecting'" class="inline-flex items-center gap-1.5">
                <span class="inline-block w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                Connecting to MCP Bridge…
              </span>
              <span v-else-if="status === 'ready'" class="inline-flex items-center gap-1.5">
                <svg class="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {{ tools.length }} tool{{ tools.length !== 1 ? 's' : '' }} available
              </span>
              <span v-else-if="status === 'error'" class="inline-flex items-center gap-1.5 text-red-500">
                <span class="inline-block w-1.5 h-1.5 rounded-full bg-red-500" />
                Connection failed
              </span>
              <span v-else class="inline-flex items-center gap-1.5">
                <span class="inline-block w-1.5 h-1.5 rounded-full bg-gray-400" />
                Idle
              </span>
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <!-- Abort button shown while streaming -->
          <button
            v-if="isStreaming"
            type="button"
            class="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/60 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-all shadow-sm"
            @click="handleAbort"
          >
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span class="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            Stop
          </button>

          <!-- Clear button -->
          <button
            v-if="messages.length > 0 && !isStreaming"
            type="button"
            class="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-black-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all"
            @click="handleClear"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
            </svg>
            New chat
          </button>
        </div>
      </div>
    </div>

    <!-- Connection error state -->
    <div v-if="status === 'error'" class="mx-6 mt-4 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 shadow-sm flex items-start gap-3">
      <div class="shrink-0 w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/40 flex items-center justify-center">
        <svg class="w-4 h-4 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-semibold text-red-700 dark:text-red-400">Could not connect to the MCP Bridge</p>
        <p class="text-xs text-red-600 dark:text-red-500 mt-1 break-words">{{ initError }}</p>
        <button
          type="button"
          class="mt-3 inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white dark:bg-black-800 border border-red-200 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-900/30 text-red-700 dark:text-red-300 transition-colors shadow-sm"
          @click="init"
        >
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Retry connection
        </button>
      </div>
    </div>

    <!-- Message feed -->
    <MessageFeed class="flex-1 min-h-0" @prompt="handleSubmit" />

    <!-- Input bar -->
    <AgentInput
      :disabled="isStreaming || status !== 'ready'"
      :loading="status === 'connecting'"
      @submit="handleSubmit"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue'

// stores
import { agentStore } from '@/stores/agent/agent'

// libraries
import useMcpClient from '@/composables/utils/Agent/useMcpClient'
import useAgentLoop from '@/composables/utils/Agent/useAgentLoop'

// relative components
import MessageFeed from './components/MessageFeed/index.vue'
import AgentInput from './components/AgentInput/index.vue'

const store = agentStore()
const status = computed(() => store.status)
const tools = computed(() => store.tools)
const messages = computed(() => store.messages)
const isStreaming = computed(() => store.isStreaming)

const initError = ref<string | null>(null)

const mcpClient = useMcpClient()
const { runTurn, abort } = useAgentLoop(mcpClient)

async function init() {
  store.setStatus('connecting')
  store.setError(null)
  initError.value = null

  try {
    await mcpClient.initialize()
    const discoveredTools = await mcpClient.listTools()
    store.setTools(discoveredTools)
    store.setStatus('ready')
  } catch (err: any) {
    initError.value = err?.message ?? 'Unknown error'
    store.setStatus('error')

    throw err
  }
}

function handleSubmit(text: string) {
  if (status.value !== 'ready') return
  runTurn(text)
}

function handleAbort() {
  abort()
}

function handleClear() {
  store.clearMessages()
}

onMounted(() => {
  init()
})
</script>
