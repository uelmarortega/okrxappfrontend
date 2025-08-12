<template>
  <div></div>
</template>
<script lang="ts" setup>
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

// enums
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'
import { videoRoomStore } from '@/stores/video_room/video_room'
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  }
})

// refs
const form = ref(new Form({
  is_microphone_on: null
}))

// computed
const videoRoomUser = computed(() =>
  videoRoomUserStore().entries.find(
    (i) =>
      i.user_id == props.huddleUser.user_id &&
      i.video_room_id == videoRoomStore().currentVideoRoomId
  )
)
const microphoneBroadcastedData = computed(() =>
  videoRoomStore().broadcastedDataEntries.find(
    (i) =>
      i.data?.video_room_user_id == videoRoomUser.value?.video_room_user_id &&
      (i.type == 'mute_user_microphone' || i.type == 'request_unmute_user_microphone')
  )
)
const micOnRequester = computed(() =>
  userStore().entries.find((i) => i.user_id == microphoneBroadcastedData.value?.user_id)
)
const mediaDeviceManager = computed(() => videoRoomStore().webrtc?.mediaDeviceManager)

watch(
  () => [microphoneBroadcastedData.value],
  () => {
    if (
      microphoneBroadcastedData.value &&
      microphoneBroadcastedData.value?.user_id != authStore().user_id &&
      props.huddleUser.user_id == authStore().user_id
    ) {
      if (microphoneBroadcastedData.value.type == 'request_unmute_user_microphone') {
        // confirm with user he grants turning the mic on. State who is requesting the mic on.
        Swal.fire({
          title: 'Turn your microphone on?',
          text: `You are being requested to turn your microphone on by ${
            micOnRequester.value?.profile?.first_name || 'someone'
          }.`,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes',
          cancelButtonText: 'No'
        })
        .then((result) => {
          if (result.isConfirmed) {
            // turn mic on for user
            mediaDeviceManager.value?.setMicrophoneEnabled(true)
            form.value.is_microphone_on = true
            videoRoomUserStore().patch(videoRoomUser.value?.video_room_user_id || 0, form.value)
          }
        })
      } else {
        // turn mic off for user
        mediaDeviceManager.value?.setMicrophoneEnabled(false)
        form.value.is_microphone_on = false
        videoRoomUserStore().patch(videoRoomUser.value?.video_room_user_id || 0, form.value)
      }

      // reset broadcasted data
      videoRoomStore().broadcastedDataEntries = videoRoomStore().broadcastedDataEntries.filter(
        (i) => i.id != microphoneBroadcastedData.value?.id
      )
    }
  }
)
</script>
