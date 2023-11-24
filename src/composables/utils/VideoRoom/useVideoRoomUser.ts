// npm dependencies
import IceState from '@/enum/modules/video_room/IceState'
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'
import { videoRoomStore } from '@/stores/video_room/video_room'
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'
import { computed } from 'vue'
import useSoundMeter from './useSoundMeter'

export default function useVideoRoomUser(user_id: number) {
  const soundMeterComposable = useSoundMeter()

  // computed
  const currentVideoRoom = computed(() =>
    videoRoomStore().entries.find(
      (i: any) => i.video_room_id == videoRoomStore().currentVideoRoomId
    )
  )
  const webrtc = computed(() => videoRoomStore().webrtc)
  const isSelf = computed(() => user_id == webrtc.value?.userId)
  const videoRoomUser = computed(() =>
    videoRoomUserStore().entries.find(
      (entry) =>
        entry.video_room_id === currentVideoRoom.value?.video_room_id && entry.user_id === user_id
    )
  )
  const audioRemoteFeed = computed(
    () =>
      videoRoomStore().webrtc?.remoteFeeds.find(
        (entry) => entry.userId == user_id && entry.type == RemoteFeedType.Audio
      )
  )
  const soundMeter = computed(() => {
    if (!isMuted.value) {
      return isSelf.value
        ? videoRoomStore().webrtc?.mainHandle?.soundMeter
        : audioRemoteFeed.value?.soundMeter
    }
    return
  })
  const isConnecting = computed(() => {
    if (isSelf.value) {
      return videoRoomStore().webrtc?.mainHandle?.state != IceState.Connected
    } else {
      return audioRemoteFeed.value && audioRemoteFeed.value.state != IceState.Connected
    }
  })
  const isConnected = computed(() => {
    if (isSelf.value) {
      return videoRoomStore().webrtc?.mainHandle?.state == IceState.Connected
    } else {
      return audioRemoteFeed.value?.state == IceState.Connected
    }
  })
  const isSpeaking = computed(() => {
    return (
      soundMeterComposable.isSpeaking.value &&
      !(isSelf.value && !videoRoomStore().mediaDeviceManager?.isMicrophoneEnabled)
    )
  })
  const isMuted = computed(() => {
    if (isSelf.value) {
      return !videoRoomStore().mediaDeviceManager?.isMicrophoneEnabled
    } else {
      return !videoRoomUser.value?.is_microphone_on
    }
  })

  return {
    currentVideoRoom,
    webrtc,
    isSelf,
    videoRoomUser,
    audioRemoteFeed,
    soundMeter,
    isConnected,
    isSpeaking,
    isMuted,
    isConnecting
  }
}
