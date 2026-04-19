// libraries
import useLlmStream, { RENDERED_TOOLS } from './useLlmStream'
import useMcpClient from './useMcpClient'

// stores
import { agentStore } from '@/stores/agent/agent'
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { AgentMessage } from '@/types/Agent/Agent'

const MAX_TOOL_TURNS = 10

export default function useAgentLoop(mcpClient: ReturnType<typeof useMcpClient>) {
  const { stream } = useLlmStream()

  let abortController: AbortController | null = null

  function abort() {
    abortController?.abort()
    abortController = null
    agentStore().isStreaming = false
    agentStore().clearActiveToolCalls()
  }

  async function runTurn(userPrompt: string | null): Promise<void> {
    const store = agentStore()

    if (userPrompt !== null) {
      store.addMessage({ role: 'user', content: userPrompt })
    }

    store.isStreaming = true
    abortController = new AbortController()

    let turnCount = 0
    const collectedOkrxIds: number[] = []

    try {
      while (turnCount < MAX_TOOL_TURNS) {
        turnCount++

        store.addMessage({ role: 'assistant', content: null })

        const { finishReason, toolCalls } = await stream(
          store.messages.slice(0, -1),
          store.tools,
          (delta) => store.updateLastAssistantChunk(delta),
          abortController.signal,
        )

        if (finishReason === 'tool_calls' && toolCalls.length > 0) {
          store.finalizeLastAssistantMessage(toolCalls)
          store.clearActiveToolCalls()

          for (const tc of toolCalls) {
            store.addActiveToolCall({ id: tc.id, name: tc.function.name, status: 'pending' })
          }

          const toolResultMessages: AgentMessage[] = []

          for (const tc of toolCalls) {
            let args: Record<string, unknown> = {}
            try {
              args = JSON.parse(tc.function.arguments || '{}')
            } catch {
              args = {}
            }

            try {
              const result = await mcpClient.callTool(tc.function.name, args)
              const text = result.content.map((c) => c.text).join('\n')

              const msg: AgentMessage = {
                role: 'tool',
                tool_call_id: tc.id,
                name: tc.function.name,
                content: result.isError ? `Error: ${text}` : text,
              }

              if (!result.isError && RENDERED_TOOLS.includes(tc.function.name)) {
                try {
                  const parsed = JSON.parse(text)
                  const ids: number[] = (parsed?.data ?? []).map((o: any) => o.id)
                  const fetched = await Promise.all(
                    ids.map((id) => okrxStore().find(id, { eager_loads: ['xfactors'] })),
                  )
                  const okrxIds = fetched
                    .filter(Boolean)
                    .map((res: any) => {
                      // Insert xfactors as separate store entries so the Brainstorm/Okrx
                      // component can look them up by parent_id from okrxStore().entries
                      if (Array.isArray(res?.xfactors)) {
                        res.xfactors.forEach((xf: any) => okrxStore().insert(xf))
                      }
                      return res?.okrx_id
                    })
                    .filter(Boolean)
                  collectedOkrxIds.push(...okrxIds)
                } catch {
                  // non-blocking — raw JSON content is still available for the LLM
                }
              }

              toolResultMessages.push(msg)
              store.updateActiveToolCall(tc.id, result.isError ? 'error' : 'done')
            } catch (err: any) {
              toolResultMessages.push({
                role: 'tool',
                tool_call_id: tc.id,
                name: tc.function.name,
                content: `Error: ${err?.message ?? 'Unknown error'}`,
              })
              store.updateActiveToolCall(tc.id, 'error')
            }
          }

          for (const msg of toolResultMessages) {
            store.addMessage(msg)
          }

          store.clearActiveToolCalls()
          continue
        }

        if (collectedOkrxIds.length > 0) {
          store.setLastAssistantOkrxIds(collectedOkrxIds)
        }

        break
      }
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        store.setError(err?.message ?? 'Unexpected error during agent run')
      }
    } finally {
      store.isStreaming = false
      store.clearActiveToolCalls()
      abortController = null
    }
  }

  return {
    runTurn,
    abort,
  }
}
