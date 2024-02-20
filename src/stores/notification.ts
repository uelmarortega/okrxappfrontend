// npm dependencies
import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

// composables
import useMerge from '@/composables/utils/useMerge'
import { authStore } from './auth'

export const notificationStore = defineStore('notification', () => {
  const entries: any = ref([])
  const unread_notifications_count: any = ref(0)
  const meta: { value: any } = ref({})
  const entriesFromWebsocket: { value: any } = ref([])

  const merge = (_entries: any[]) => {
    entries.value = useMerge().mergeEntries(entries.value, _entries, 'notification_id')
  }

  const fetch = (): Promise<unknown> | undefined => {
    if (Object.keys(meta.value).length === 1 || (meta.value.last_page > meta.value.current_page && meta.value.total != 0)) {
      return new Promise((resolve, reject) => {
        const latest_notification = entries.value[entries.value.length-1]
        const params: any = {}
        if (latest_notification) {
          params.earlier_than = latest_notification.notification_id
        }
        axios
          .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/notifications/`, {
            params,
          })
          .then((response: any) => {
            merge(response.data.data)
            meta.value = response.data.meta
            entriesFromWebsocket.value = []
            unread_notifications_count.value = response.data.meta.unread_notifications_count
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
        window.Echo.private(`App.Models.User.${authStore().user_id}`).notification(
          (notification: any) => {  
           
            if(!entriesFromWebsocket.value.find((i:any) => i.id == notification.id)){
              unread_notifications_count.value++
              entriesFromWebsocket.value.push(notification)
            }
          
            if(entries.value.length !== 0){
              useMerge().mergeEntriesFromWebsocket(entries.value,[{
                data : notification,
                notification_id: notification.id,
                type: notification.type,
                created_at:notification.created_at
              }],'notification_id')
            }
          }
        )
      }
  }

  const markAllAsRead = (): Promise<unknown> | undefined  => {
    return new Promise((resolve, reject) => {
      axios
        .patch(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/account/notifications/markAsRead`)
        .then((response: any) => {
          unread_notifications_count.value = 0
          resolve(response)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  const fetchUnreadNotificationsCount = (): Promise<unknown> | undefined  => {
    return new Promise((resolve, reject) => {
      axios
        .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/notifications/unread_notifications_count`)
        .then((response: any) => {
          meta.value.unread_notifications_count = response.data
          resolve(response)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  return {
    entries,
    meta,
    unread_notifications_count,
    fetch,
    listen,
    markAllAsRead,
    fetchUnreadNotificationsCount
  }
})
