import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { videoRoomUserStore } from './video_room_user'

export const videoRoomStore = defineStore('video_room', () => {
  const crud = useCrud({
    resource: {
      identifier: 'video_room_id',
      path: 'video_rooms'
    },
    seedRelatedModels: (video_room) => {
      if (video_room.video_room_users) {
        videoRoomUserStore().merge(video_room.video_room_users)
      }
    }
  })

  return {
    ...crud
  }
})
