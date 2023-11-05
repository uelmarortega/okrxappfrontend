import { authStore } from '@/stores/auth'
import type { Channel } from 'laravel-echo'

export default function useListenToVideoRoomCreation(crud: any) {
  const private_channels: Array<{ channel_name: string; private_channel: Channel }> = []

  /**
   * Listen to Video Room Creation
   *
   */
  async function listenToVideoRoomCreation(video_roomable_id: number, video_roomable_type: string) {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.videoRooms.${video_roomable_id}.${video_roomable_type}`

    if (private_channels.find((i) => i.channel_name == channel_name) == null) {
      const private_channel = window.Echo.private(channel_name).listen(
        '.created',
        (e: { model: any }) => {
          crud.insert(e.model)
        }
      )

      private_channels.push({ channel_name, private_channel })
    }
  }

  return {
    listenToVideoRoomCreation
  }
}
