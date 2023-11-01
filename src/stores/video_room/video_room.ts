import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { videoRoomUserStore } from './video_room_user'
import useIceServers from '@/composables/utils/VideoRoom/useIceServers'
import useMediaDeviceManager from '@/composables/utils/VideoRoom/useMediaDeviceManager'
import useWebRtc from '@/composables/utils/VideoRoom/useWebRtc'
import useBroadcastedData from '@/composables/utils/VideoRoom/useBroadcastedData'
import useScreenShareControl from '@/composables/utils/VideoRoom/useScreenShareControl'
import useFloatingVideoFeed from '@/composables/utils/VideoRoom/useFloatingVideoFeed'
import useListenToVideoRoomCreation from '@/composables/utils/VideoRoom/useListenToVideoRoomCreation'
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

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
  const useBroadcastedDataComposable = useBroadcastedData(crud)

  /**
   * Listen to Broadcast Channel
   */
  async function listen(video_room_id: number) {
    const channel = await crud.listen('VideoRooms.' + video_room_id)
    channel.private_channel.listenForWhisper('broadcastData', (e: any) => {
      useBroadcastedDataComposable.handleBroadcastedData(e)
    })
  }

  

  return {
    ...crud,
    entries: crud.entries.value as VideoRoom[],
    ...useListenToVideoRoomCreation(crud),
    ...useIceServers(),
    ...useMediaDeviceManager(),
    ...useWebRtc(),
    ...useScreenShareControl(),
    ...useFloatingVideoFeed(),
    ...useBroadcastedDataComposable,
    listen
  }
})
