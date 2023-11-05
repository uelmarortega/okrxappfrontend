import { ref } from 'vue'
import { authStore } from '@/stores/auth'
import type { BroadcastedData } from '@/types/VideoRoom/BroadcastedData'

export default function useBroadcastedData(crud: any) {
  const broadcastedDataEntries = ref<Array<any>>([])

  function handleBroadcastedData(data: BroadcastedData) {
    if (data.remove) {
      broadcastedDataEntries.value = broadcastedDataEntries.value.filter((i) => i.id != data.id)
    } else {
      broadcastedDataEntries.value.push(data)
      if (data.seconds_to_expire) {
        setTimeout(() => {
          broadcastedDataEntries.value = broadcastedDataEntries.value.filter((i) => i.id != data.id)
        }, data.seconds_to_expire * 1000)
      }

      if (data.type == 'encouragement_emoji') {
        const audio = document.createElement('audio')
        audio.src = '/audio/encouragement_emoji.mp3'
        audio.autoplay = true
        audio.volume = 0.02
      }
    }
  }

  function broadcastData(data: BroadcastedData, video_room_id: number) {
    const channel = crud.subscription_channels.value.find(
      (i: any) => i.name == 'VideoRooms.' + video_room_id
    )
    data.user_id = authStore().user?.user_id
    if (!data.id) {
      data.id = Math.random().toString(36).substring(7)
    }

    if (channel) {
      channel.private_channel.whisper('broadcastData', data)
    }
    handleBroadcastedData(data)
  }

  return {
    broadcastedDataEntries,
    handleBroadcastedData,
    broadcastData
  }
}
