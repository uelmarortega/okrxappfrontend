import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Macro } from '@/types/Macro/Macro'
import { authStore } from '../auth'

export const macrosStore = defineStore('macro', () => {
  const crud = useCrud({
    resource: {
      identifier: 'macro_id',
      path: 'macros'
    },
    allowComplexProps: ['meta']
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (macroable_id: Number, macroable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization?.organization_id}.macros.${macroable_id}.${macroable_type}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.macro.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.macro.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.macro.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
      }
    })
  }

  /**
   * Update Macro Timer
   */
  const updateMacroTimer = (form: Form) => {
    return new Promise((resolve, reject) => {
      form.post(`${import.meta.env.VITE_BACKEND_URL}/api/macros/timer/update`)
        .then(({ data: { data } }: any) => {
          crud.insert(data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as Macro[],
    updateMacroTimer,
    listen
  }
})
