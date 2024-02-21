import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { CoachingLog } from '@/types/Macro/CoachingLog'
import axios from 'axios'
import { authStore } from '../auth'

export const coachingLogStore = defineStore('coaching_log', () => {
  const crud = useCrud({
    resource: {
      identifier: 'coaching_log_id',
      path: 'coaching_logs'
    },
    allowComplexProps: true,
  })

  function sendMail(coaching: object) {
    return new Promise((resolve, reject) => {
      // @ts-ignore
      axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/coaching_logs/${coaching?.coaching_log_id}/send_email`)
        .then(({ data: { data } }: any) => {
          resolve(data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  /**
   * Listen to Broadcast Channel
   */
  const listen = (member_id: number) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.coaching_logs.${member_id}`

    crud.listen(channel_name).then((channel: any) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.coachingLog.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.coachingLog.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as CoachingLog[],
    sendMail,
    listen,
  }
})
