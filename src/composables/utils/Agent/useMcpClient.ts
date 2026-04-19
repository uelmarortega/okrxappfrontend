// npm dependencies
import { ref } from 'vue'

// stores
import { authStore } from '@/stores/auth'

// composables
import useMcpToken from '@/composables/utils/Agent/useMcpToken'

// types
import type { AgentTool } from '@/types/Agent/Agent'

const MCP_URL = `${import.meta.env.VITE_MCP_BRIDGE_URL}/mcp`

let _requestId = 0
function nextId() {
  return ++_requestId
}

interface JsonRpcResponse<T = unknown> {
  jsonrpc: '2.0'
  id: number
  result?: T
  error?: { code: number; message: string }
}

interface McpToolRaw {
  name: string
  description: string
  inputSchema: {
    type: 'object'
    properties?: Record<string, unknown>
    required?: string[]
  }
}

interface CallToolResult {
  content: Array<{ type: string; text: string }>
  isError?: boolean
}

export default function useMcpClient() {
  const sessionId = ref<string | null>(null)
  const mcpToken = useMcpToken()

  async function buildHeaders(includeSession = true): Promise<Record<string, string>> {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${await mcpToken.getToken()}`,
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    }
    if (includeSession && sessionId.value) {
      headers['mcp-session-id'] = sessionId.value
    }
    return headers
  }

  // WebStandardStreamableHTTPServerTransport may reply with an SSE stream
  // instead of a plain JSON body. Parse the stream and return the first
  // event that carries a JSON-RPC id (i.e. the response, not a ping/keepalive).
  async function parseSSEResponse<T>(response: Response): Promise<JsonRpcResponse<T>> {
    const reader = response.body!.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    let chunk = await reader.read()
    while (!chunk.done) {
      buffer += decoder.decode(chunk.value, { stream: true })

      const events = buffer.split('\n\n')
      buffer = events.pop() ?? ''

      for (const event of events) {
        let dataLine = ''
        for (const line of event.split('\n')) {
          if (line.startsWith('data: ')) dataLine = line.slice(6)
        }
        if (!dataLine) continue
        try {
          const parsed = JSON.parse(dataLine) as JsonRpcResponse<T>
          if (parsed.id !== undefined) return parsed
        } catch {
          // skip non-JSON lines (comments, keepalives, etc.)
        }
      }

      chunk = await reader.read()
    }

    throw new Error('MCP SSE stream ended without a JSON-RPC response')
  }

  async function rpc<T>(method: string, params: Record<string, unknown> = {}, isNew = false): Promise<T> {
    const body = {
      jsonrpc: '2.0',
      method,
      params,
      id: nextId(),
    }

    // Use native fetch — Axios injects "Accept: application/json, text/plain, */*"
    // which causes WebStandardStreamableHTTPServerTransport to return 406.
    const response = await fetch(MCP_URL, {
      method: 'POST',
      headers: await buildHeaders(!isNew),
      body: JSON.stringify(body),
    })

    if (isNew) {
      const sid = response.headers.get('mcp-session-id')
      if (sid) sessionId.value = sid
    }

    if (!response.ok) {
      const text = await response.text()
      throw new Error(`MCP HTTP ${response.status}: ${text}`)
    }

    // MCP notifications return 202 Accepted with an empty body — no JSON to parse.
    if (response.status === 202) return undefined as T

    const contentType = response.headers.get('content-type') ?? ''
    const data: JsonRpcResponse<T> = contentType.includes('text/event-stream')
      ? await parseSSEResponse<T>(response)
      : await response.json()

    if (data.error) {
      throw new Error(`MCP error ${data.error.code}: ${data.error.message}`)
    }

    return data.result as T
  }

  // JSON-RPC notifications must be sent WITHOUT an id field.
  // Sending an id turns them into requests, causing the server to return -32601.
  async function notify(method: string, params: Record<string, unknown> = {}): Promise<void> {
    const body = { jsonrpc: '2.0', method, params }

    const response = await fetch(MCP_URL, {
      method: 'POST',
      headers: await buildHeaders(),
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const text = await response.text()
      throw new Error(`MCP HTTP ${response.status}: ${text}`)
    }
  }

  async function initialize(): Promise<void> {
    await rpc(
      'initialize',
      {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'okrxapp-vue', version: '1.0.0' },
      },
      true,
    )

    await notify('notifications/initialized')

    const orgUuid = authStore().currentOrganization?.uuid
    if (orgUuid) {
      console.log(orgUuid)
      await callTool('select_organization', { organizationUuid: orgUuid })
    }
  }

  async function listTools(): Promise<AgentTool[]> {
    const result = await rpc<{ tools: McpToolRaw[] }>('tools/list', {})

    return (result.tools ?? []).map((t) => ({
      type: 'function' as const,
      function: {
        name: t.name,
        description: t.description,
        parameters: t.inputSchema,
      },
    }))
  }

  async function callTool(name: string, args: Record<string, unknown>): Promise<CallToolResult> {
    const result = await rpc<CallToolResult>('tools/call', {
      name,
      arguments: args,
    })
    return result
  }

  return {
    sessionId,
    initialize,
    listTools,
    callTool,
  }
}
