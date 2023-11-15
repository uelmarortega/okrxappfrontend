// npm dependencies
import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'
import { parseISO } from 'date-fns'

// composables
import useMerge from '@/composables/utils/useMerge'
import { authStore } from './auth'

export const notificationStore = defineStore('notification', () => {
  const entries: any = ref([])
  const unread_notifications_count: any = ref(0)
  const meta: { value: any } = ref({})

  const merge = (_entries: any[]) => {
    entries.value = useMerge().mergeEntries(entries.value, _entries, 'notification_id')
  }

  const fetch = (): Promise<unknown> | undefined => {
    if (Object.keys(meta.value).length === 0|| (meta.value.last_page > meta.value.current_page && meta.value.total != 0)) {
      return new Promise((resolve, reject) => {
        const latest_notification = entries.value.sort(
          (a: any, b: any) => parseISO(a.created_at).getTime() - parseISO(b.created_at).getTime()
        )[0]
        const params: any = {}
        if (latest_notification) {
          params.earlier_than = latest_notification.created_at
        }
        axios
          .get(import.meta.env.VITE_BACKEND_URL + '/api/notifications/', {
            params,
          })
          .then((response: any) => {
            merge(response.data.data)
            meta.value = response.data.meta
            resolve(response)
          })
          .catch((error: any) => {
            reject(error)
          })
      })
    }
  }

  

  const listen = () => {
    if (window.Echo) {
      window.Echo.private(`App.Models.User.${authStore().user?.user_id}`).notification(
        (notification: any) => {
          merge([notification])
          unread_notifications_count.value++
        }
      )
    }
  }

  return {
    entries,
    meta,
    unread_notifications_count,
    fetch,
    listen
  }
})
