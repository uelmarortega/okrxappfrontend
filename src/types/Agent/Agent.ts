export type AgentRole = 'user' | 'assistant' | 'tool'

export interface ToolCallFunction {
  name: string
  arguments: string
}

export interface AgentToolCall {
  id: string
  type: 'function'
  function: ToolCallFunction
}

export interface AgentMessage {
  role: AgentRole
  content: string | null
  tool_calls?: AgentToolCall[]
  tool_call_id?: string
  name?: string
  okrxIds?: number[]
}

export interface AgentToolInputSchema {
  type: 'object'
  properties?: Record<string, unknown>
  required?: string[]
}

export interface AgentTool {
  type: 'function'
  function: {
    name: string
    description: string
    parameters: AgentToolInputSchema
  }
}

export type ActiveToolCallStatus = 'pending' | 'done' | 'error'

export interface ActiveToolCall {
  id: string
  name: string
  status: ActiveToolCallStatus
}

export type AgentStatus = 'idle' | 'connecting' | 'ready' | 'error'
