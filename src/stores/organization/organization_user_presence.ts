import useCrud from '@/composables/pinia/useCrud'
import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { PresenceChannel } from 'laravel-echo'

export const organizationUserPresenceStore = defineStore('organization_user_presence', () => {
  const onlineUsers = ref<Array<{ user_id: number; full_name: string }>>([])
  const presenceChannel = ref<PresenceChannel|null>()
  const currentOrganization = ref<number|null>()

  function addOnlineUser(user: any) {
    onlineUsers.value.push(user)
  }
  function removeOnlineUser(user: any) {
    onlineUsers.value = onlineUsers.value.filter((i) => i.user_id != user.user_id)
  }

  function subscribe(organization_id: number) {
    if (currentOrganization.value != organization_id) {
      if (currentOrganization.value) {
        unSubscribe(currentOrganization.value)
      }
      
      currentOrganization.value = organization_id
      presenceChannel.value = window.Echo.join(
        `organization_user_presence.${organization_id}`
      ).here((users: any) => {
        onlineUsers.value = users
      })
      .joining((user: any) => {
        addOnlineUser(user)
      })
      .leaving((user: any) => {
        removeOnlineUser(user)
      })
    }
  }

  function unSubscribe(organization_id: number) {
    if (presenceChannel.value) {
      window.Echo.leave(`organization_user_presence.${organization_id}`)
      onlineUsers.value = []
      presenceChannel.value = null
      currentOrganization.value = null
    }
  }

  return {
    onlineUsers,
    subscribe,
    unSubscribe,
  }
})
