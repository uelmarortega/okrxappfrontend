// npm dependencies
import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'
import { authStore } from '../auth'
import useRandomStringGenerator from '@/composables/utils/useRandomStringGenerator'
import axios from 'axios'

export const openAiStore = defineStore('open_ai', () => {
  const subscriptionChannel = ref<Channel>()
  const streamEventCallbacks = ref<{ completion_id: string; callback: Function }[]>([])
  const channelId = ref<string>()

  async function generateCompletion(
    prompt: string,
    stream_event: Function | undefined = undefined,
    abort_controller?: AbortController | null,
  ) {
    const completion_id = useRandomStringGenerator().createRandomString(10)

    if (!channelId.value) {
      channelId.value = useRandomStringGenerator().createRandomString(10)
    }

    if (stream_event) {
      await listen(channelId.value)
    }

    return new Promise((resolve, reject) => {
      if (stream_event) {
        streamEventCallbacks.value.push({
          completion_id,
          callback: stream_event
        })
      }

      axios
        .post(
          `${import.meta.env.VITE_BACKEND_URL}/api/open-ai/chat-gpt-completion`,
          {
            channel_id: channelId.value,
            completion_id,
            prompt,
            stream_event: !!stream_event,
            signal: abort_controller ? abort_controller.signal : undefined
          }
        )
        .then((response) => {
          // remove stream event callback
          streamEventCallbacks.value = streamEventCallbacks.value.filter((i) => i.completion_id !== completion_id)

          resolve(response.data)
        })
        .catch(reject)
    })
  }

  function listen(id: string) {
    return new Promise<void>((resolve) => {
      if (!subscriptionChannel.value) {
        subscriptionChannel.value = window.Echo.private(
          `chat-gpt-completion.${authStore().user?.user_id}.${id}`
        ).listen('.streamEvent', (e: { completion_id: string; content: any }) => {
          const callback = streamEventCallbacks.value.find(
            (i) => i.completion_id === e.completion_id
          )

          if (callback) {
            callback.callback(e.content)
          }
        })

        subscriptionChannel.value?.subscribed(function () {
          resolve()
        })
      } else {
        resolve()
      }
    })
  }

  return {
    generateCompletion
  }
})
