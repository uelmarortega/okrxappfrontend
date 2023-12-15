import { ref } from 'vue'
import type { Channel, PresenceChannel } from 'laravel-echo'

// types
import { authStore } from '@/stores/auth'

export default function useSessionPresence() {
  const presence_channels = ref<Array<{ channel_name: string; presence_channel: PresenceChannel, users: Array<{ user_id: number, full_name: string }> }>>([])

  // methods
  function join(
    session_id: number,
  ): Promise<{ private_channel: Channel; existing?: Boolean }> {
    return new Promise((resolve) => {
      const channel_name = `organizations.${authStore().currentOrganization
        ?.organization_id}.presence-session.${session_id}`

      const private_channel = window.Echo.join(channel_name).here((users: Array<{ user_id: number, full_name: string }>) => {
        const channel = {
          channel_name,
          presence_channel: private_channel,
          users
        }
        presence_channels.value.push(channel)
        resolve({ private_channel })
      })
      .joining((user: any) => {
        addUserPresence(channel_name, user)
      })
      .leaving((user: any) => {
        removeUserPresence(channel_name, user.user_id)
      })
    })
  }

  function leave(session_id: number) {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.presence-session.${session_id}`

    const index = presence_channels.value.findIndex(
      (i) => i.channel_name == channel_name
    )

    if (index != -1) {
      window.Echo.leaveChannel('presence-'+channel_name)
      presence_channels.value.splice(index, 1)
    }
  }

  function addUserPresence(channel_name: string, user: { user_id: number, full_name: string }) {
    const channel = presence_channels.value.find((channel) => channel.channel_name === channel_name)
    if (channel) {
      channel.users.push(user)
    }
  }

  function removeUserPresence(channel_name: string, user_id: number) {
    const channel = presence_channels.value.find((channel) => channel.channel_name === channel_name)
    if (channel) {
      const index = channel.users.findIndex(
        (i) => i.user_id == user_id
      )
  
      if (index != -1) {
        channel.users.splice(index, 1)
      }
    }
    
  }

  return {
    presence_channels,
    join,
    leave,
  }
}
