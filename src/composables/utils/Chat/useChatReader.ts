import Model from '@/enum/modules/Model'
import { huddleStore } from '@/stores/huddle/huddle'
import { okrxStore } from '@/stores/okrx/okrx'
import axios from 'axios'

export default function useChatReader() {
  // functions
  function markChatsAsRead(chatable_id: number, chatable_type: string) {
    return new Promise((resolve, reject) => {
      switch (chatable_type) {
        case Model.Huddle:
          {
            const huddle = huddleStore().entries.find((i) => i.huddle_id === chatable_id)
            if (huddle) {
              huddle.unread_chats_count = 0
            }
          }
          break
        case Model.Okrx:
          {
            const okrx = okrxStore().entries.find((i) => i.okrx_id === chatable_id)
            if (okrx) {
              okrx.unread_chats_count = 0
            }
          }
          break
      }

      axios
        .post(
          `${
            import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''
          }/api/chats/mark_chats_as_read`,
          {
            chatable_id,
            chatable_type
          }
        )
        .then((response) => {
          resolve(response.data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  return {
    markChatsAsRead
  }
}
