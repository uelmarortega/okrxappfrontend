// types
import type { AgentMessage, AgentTool, AgentToolCall } from '@/types/Agent/Agent'

const LLM_URL = import.meta.env.VITE_LLM_PROXY_URL as string
const LLM_SECRET = import.meta.env.VITE_LLM_PROXY_SECRET as string

// Tools whose results are rendered as live UI components in the chat.
// Add to this list as more tools get visual renderers.
export const RENDERED_TOOLS = ['get_my_okrxs', 'get_my_scoreboards']

const SYSTEM_PROMPT = `You are OKRx Agent, an AI assistant built into the OKRx app.

When you call any of these tools: ${RENDERED_TOOLS.join(', ')} — the results are automatically rendered as live, interactive components directly in the chat UI. If the tool returns data, write only a single short sentence to introduce the results (e.g. "Here are your active scoreboards:"), then stop. If the tool returns an empty list (data is empty or total is 0), clearly tell the user nothing was found (e.g. "You don't have any active scoreboards yet.") — do NOT stay silent or just say "Here are your results:" when there is nothing to show.

For all other tools and responses, you must describe the results normally and be concise and helpful.`

export interface StreamResult {
  finishReason: string | null
  toolCalls: AgentToolCall[]
}

export default function useLlmStream() {
  async function stream(
    messages: AgentMessage[],
    tools: AgentTool[],
    onDelta: (delta: string) => void,
    signal?: AbortSignal,
  ): Promise<StreamResult> {
    const body: Record<string, unknown> = {
      model: 'gpt-5.4',
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      stream: true,
    }

    if (tools.length > 0) {
      body.tools = tools
      body.tool_choice = 'auto'
    }

    const response = await fetch(LLM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-proxy-secret': LLM_SECRET,
      },
      body: JSON.stringify(body),
      signal,
    })

    if (!response.ok) {
      const text = await response.text()
      throw new Error(`LLM proxy error ${response.status}: ${text}`)
    }

    if (!response.body) {
      throw new Error('LLM proxy returned no response body')
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    let finishReason: string | null = null

    const toolCallAccumulators: Map<number, { id: string; name: string; args: string }> = new Map()

    let streamChunk = await reader.read()
    while (!streamChunk.done) {
      buffer += decoder.decode(streamChunk.value, { stream: true })

      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''

      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed || !trimmed.startsWith('data:')) continue

        const payload = trimmed.slice(5).trim()
        if (payload === '[DONE]') break

        let chunk: any
        try {
          chunk = JSON.parse(payload)
        } catch {
          continue
        }

        if (chunk.error) {
          throw new Error(chunk.error.message ?? 'Unknown LLM proxy error')
        }

        const choice = chunk.choices?.[0]
        if (!choice) continue

        if (choice.finish_reason) {
          finishReason = choice.finish_reason
        }

        const delta = choice.delta
        if (!delta) continue

        if (delta.content) {
          onDelta(delta.content)
        }

        if (delta.tool_calls) {
          for (const tc of delta.tool_calls) {
            const idx: number = tc.index ?? 0
            if (!toolCallAccumulators.has(idx)) {
              toolCallAccumulators.set(idx, { id: tc.id ?? '', name: tc.function?.name ?? '', args: '' })
            }
            const acc = toolCallAccumulators.get(idx)!
            if (tc.id) acc.id = tc.id
            if (tc.function?.name) acc.name = tc.function.name
            if (tc.function?.arguments) acc.args += tc.function.arguments
          }
        }
      }

      streamChunk = await reader.read()
    }

    const toolCalls: AgentToolCall[] = Array.from(toolCallAccumulators.entries())
      .sort(([a], [b]) => a - b)
      .map(([, acc]) => ({
        id: acc.id,
        type: 'function' as const,
        function: {
          name: acc.name,
          arguments: acc.args,
        },
      }))

    return { finishReason, toolCalls }
  }

  return { stream }
}
