import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser'

export const videoRoomUserStore = defineStore('video_room_user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'video_room_user_id',
      path: 'video_room_users'
    },
    seedRelatedModels: (video_room_user) => {
      if (video_room_user.user) {
        userStore().insert(video_room_user.user)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (video_room_id: Number) => {
    const channel_name = `VideoRoom.${video_room_id}.video_room_users`

    return crud.listen(channel_name)
  }

  return {
    ...crud,
    entries: crud.entries.value as VideoRoomUser[],
    listen
  }
})
