// npm dependencies
import { defineStore } from 'pinia'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { FormResponse } from '@/types/Form/FormResponse'
import type { Channel } from 'laravel-echo'

export const formResponseStore = defineStore('form_response', () => {
  const crud = useCrud({
    resource: {
      identifier: 'form_response_id',
      path: 'form_responses'
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.formResponse.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.formResponse.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.formResponse.deleted', (e: { model: any }) => {
        crud.delete(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries.value as FormResponse[],
    listen
  }
})
