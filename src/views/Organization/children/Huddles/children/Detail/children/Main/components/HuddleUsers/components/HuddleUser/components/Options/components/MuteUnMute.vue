<template>
  <list-group-item
    v-if="
      authHuddleUser?.role === HuddleUserRole.Leader && huddleUser.user_id != authStore().user_id
    "
    @click="handleClick"
  >
    <template #prefix>
      <Fa v-if="videoRoomUser?.is_microphone_on" :icon="['fal', 'microphone-slash']"></Fa>
      <Fa v-else :icon="['fal', 'microphone']"></Fa>
    </template>
    {{ videoRoomUser?.is_microphone_on ? 'Mute User Microphone' : 'Unmute User Microphone' }}
  </list-group-item>
</template>
<script lang="ts" setup>
// npm dependencies
import { computed, type PropType } from 'vue'
import { ListGroupItem } from 'flowbite-vue'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

// enums
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'

// stores
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { authStore } from '@/stores/auth'
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'
import { videoRoomStore } from '@/stores/video_room/video_room'
import { useToast } from 'vue-toast-notification'

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  }
})

// computed
const authHuddleUser = computed(() =>
  huddleUserStore().entries.find((i) => i.user_id == authStore().user_id)
)
const videoRoomUser = computed(() =>
  videoRoomUserStore().entries.find(
    (i) =>
      i.user_id == props.huddleUser.user_id &&
      i.video_room_id == videoRoomStore().currentVideoRoomId
  )
)

// functions
function handleClick() {
  if (videoRoomUser.value?.is_microphone_on) {
    videoRoomStore().broadcastData(
      {
        type: 'mute_user_microphone',
        data: {
          video_room_user_id: videoRoomUser.value.video_room_user_id
        }
      },
      videoRoomStore().currentVideoRoomId
    )

    useToast().success('Mute request sent.', { position: 'top-right' })
  } else {
    videoRoomStore().broadcastData(
      {
        type: 'request_unmute_user_microphone',
        data: {
          video_room_user_id: videoRoomUser.value?.video_room_user_id
        }
      },
      videoRoomStore().currentVideoRoomId
    )

    useToast().success('UnMute request sent.', { position: 'top-right' })
  }
}
</script>
