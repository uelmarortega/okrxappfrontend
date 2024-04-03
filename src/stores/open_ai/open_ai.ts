// npm dependencies
import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'
import { authStore } from '../auth'
import useRandomStringGenerator from '@/composables/utils/useRandomStringGenerator'
import axios from 'axios'

export const openAiStore = defineStore('open_ai', () => {
  const subscriptionChannel = ref<Channel>()
  const streamEventCallbacks = ref<{ id: string; callback: Function }[]>([])

  async function generateCompletion(prompt: string, stream_event: Function|undefined = undefined) {
    const id = useRandomStringGenerator().createRandomString(10)

    if (stream_event) {
      await listen(id)
    }

    return new Promise((resolve, reject) => {
      if (stream_event) {
        streamEventCallbacks.value.push({
          id,
          callback: stream_event
        })
      }

      axios
        .post(
          `${
            import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''
          }/api/open-ai/chat-gpt-completion`,
          {
            id,
            prompt
          }
        )
        .then((response) => {
          // remove stream event callback
          streamEventCallbacks.value = streamEventCallbacks.value.filter(
            (i) => i.id !== id
          )

          resolve(response.data)
        })
        .catch(reject)
    })
  }

  function listen(id: string) {
    return new Promise<void>((resolve) => {
      if (!subscriptionChannel.value) {
        subscriptionChannel.value = window.Echo.private(
          `chat-gpt-completion.${authStore().user
            ?.user_id}.${id}`
        ).listen('.streamEvent', (e: { id: string; content: any }) => {
          const callback = streamEventCallbacks.value.find((i) => i.id === e.id)

          if (callback) {
            callback.callback(e.content)
            console.log('stream event', e.content)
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
