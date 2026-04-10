import { computed, ref } from 'vue'
import { WebRtc } from '@/lib/WebRtc/WebRtc'
import { authStore } from '@/stores/auth'
import { videoRoomStore } from '@/stores/video_room/video_room'
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser'

export default function useWebRtc() {
  const webrtc = ref<WebRtc | null>()
  const currentVideoRoomId = ref()
  // const janus_token_generator = useJanusTokenGenerator()

  function initiateWebrtc(video_room_id: number, options?: { servers: string[] }) {
    currentVideoRoomId.value = video_room_id
    const auth = authStore().user
    const room_id = `${import.meta.env.VITE_APP_ENV || 'local'}-room-${video_room_id}`
    let server = [
      import.meta.env.VITE_JANUS_WEBSOCKET_SERVER,
      import.meta.env.VITE_JANUS_API_SERVER
    ]

    if (options?.servers) {
      server = [...(options?.servers || []), ...server]
    }

    console.log('server', server)

    const ice_servers = videoRoomStore().iceServers
    const media_device_manager = videoRoomStore().mediaDeviceManager

    startSorting()

    return new Promise<WebRtc | undefined | null>((resolve, reject) => {
      if (media_device_manager) {
        webrtc.value = new WebRtc(
          auth?.user_id || 0,
          room_id,
          server,
          ice_servers,
          intercept,
          media_device_manager
        )
        webrtc.value
          .connect()
          .then(() => {
            resolve(webrtc.value)
          })
          .catch(reject)
      } else {
        console.error('media_device_manager is not initialized')
      }
    })
  }

  async function intercept(request: any) {
    // request.token = await janus_token_generator.generateJanusToken()
    return request
  }

  // state
  const sortedSpeakers = ref<VideoRoomUser[]>([])
  const interval = ref()

  // computed
  const mappedVideoRoomUsers = computed(() => {
    // map each video room user and add the corresponding remote_feeds
    // filter the list to only include users with remote_feeds
    const items = videoRoomUserStore().entries.map((item: VideoRoomUser) => {
      return {
        ...item,
        remote_feeds: webrtc.value?.remoteFeeds.filter((i) => i.userId == item.user_id) || []
      }
    })

    return items.filter(
      (i) =>
        ((i.remote_feeds?.length || 0) > 0 || i.user_id == webrtc.value?.userId) &&
        i.video_room_id == currentVideoRoomId.value
    )
  })
  const authVideoRoomUser = computed(
    () =>
      mappedVideoRoomUsers.value.find(
        (i) => i.user_id == authStore().user?.user_id
      ) as VideoRoomUser
  )

  function sortItems() {
    // sort videoRoomUsers based on voice volume
    sortedSpeakers.value = []

    const other_users = mappedVideoRoomUsers.value
      .filter((i) => i.user_id != authStore().user?.user_id)
      .sort((a, b) => {
        const a_remote_audio_feed = a.remote_feeds?.find((i) => i.type == 'audio')
        const b_remote_audio_feed = b.remote_feeds?.find((i) => i.type == 'audio')

        return (
          (b_remote_audio_feed?.soundMeter?.volume || 0) -
          (a_remote_audio_feed?.soundMeter?.volume || 0)
        )
      })

    sortedSpeakers.value = sortedSpeakers.value.concat(other_users)
  }

  function startSorting() {
    sortItems()
    interval.value = setInterval(() => {
      sortItems()
    }, 1000)
  }

  function destroyWebrtc() {
    if (webrtc.value) {
      webrtc.value.destroy()
      webrtc.value = null
    }

    clearInterval(interval.value)
  }

  return {
    webrtc,
    sortedSpeakers,
    mappedVideoRoomUsers,
    authVideoRoomUser,
    currentVideoRoomId,
    initiateWebrtc,
    destroyWebrtc
  }
}
