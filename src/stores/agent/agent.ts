// npm dependencies
import { ref } from 'vue'
import { defineStore } from 'pinia'

// types
import type { AgentMessage, AgentTool, ActiveToolCall, AgentStatus } from '@/types/Agent/Agent'

export const agentStore = defineStore('agent', () => {
  const messages = ref<AgentMessage[]>([])
  const tools = ref<AgentTool[]>([])
  const isStreaming = ref(false)
  const activeToolCalls = ref<ActiveToolCall[]>([])
  const status = ref<AgentStatus>('idle')
  const error = ref<string | null>(null)

  function addMessage(message: AgentMessage) {
    messages.value.push(message)
  }

  function updateLastAssistantChunk(delta: string) {
    const last = messages.value[messages.value.length - 1]
    if (last && last.role === 'assistant') {
      last.content = (last.content ?? '') + delta
    } else {
      messages.value.push({ role: 'assistant', content: delta })
    }
  }

  function finalizeLastAssistantMessage(toolCalls?: AgentMessage['tool_calls']) {
    const last = messages.value[messages.value.length - 1]
    if (last && last.role === 'assistant' && toolCalls?.length) {
      last.tool_calls = toolCalls
    }
  }

  function setLastAssistantOkrxIds(ids: number[]) {
    const last = messages.value[messages.value.length - 1]
    if (last && last.role === 'assistant') {
      last.okrxIds = ids
    }
  }

  function clearMessages() {
    messages.value = []
    activeToolCalls.value = []
    error.value = null
  }

  function setTools(newTools: AgentTool[]) {
    tools.value = newTools
  }

  function setStatus(newStatus: AgentStatus) {
    status.value = newStatus
  }

  function setError(message: string | null) {
    error.value = message
  }

  function addActiveToolCall(toolCall: ActiveToolCall) {
    activeToolCalls.value.push(toolCall)
  }

  function updateActiveToolCall(id: string, status: ActiveToolCall['status']) {
    const call = activeToolCalls.value.find((c) => c.id === id)
    if (call) {
      call.status = status
    }
  }

  function clearActiveToolCalls() {
    activeToolCalls.value = []
  }

  return {
    messages,
    tools,
    isStreaming,
    activeToolCalls,
    status,
    error,
    addMessage,
    updateLastAssistantChunk,
    finalizeLastAssistantMessage,
    setLastAssistantOkrxIds,
    clearMessages,
    setTools,
    setStatus,
    setError,
    addActiveToolCall,
    updateActiveToolCall,
    clearActiveToolCalls,
  }
})
