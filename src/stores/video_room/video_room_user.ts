import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'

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

  return {
    ...crud
  }
})
