<template>
  <div v-if="session.status == SessionStatus.InProgress">
    <VideoRoomVue @joined="attend" v-if="videoRoom && isLoaded" :videoRoom="videoRoom"
      :disableFloatingVideoFeedForUserIds="disableFloatingVideoFeedForUserIds"
      :isChatDisabled="isChatDisabled"
      :isFloatingVideoFeedMinimizedIfNoVideo="isFloatingVideoFeedMinimizedIfNoVideo" :isDefaultEmojiHidden="isDefaultEmojiHidden" />
    <div v-else class="bg-white fixed w-full h-full top-0 left-0 z-[60]"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, onMounted, onUnmounted } from 'vue'

// common components
import VideoRoomVue from '@/components/atomic-design/organisms/VideoRoom/index.vue'

// stores
import { videoRoomStore } from '@/stores/video_room/video_room'
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'
import { authStore } from '@/stores/auth'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// types
import type { Session } from '@/types/Session/Session'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  disableFloatingVideoFeedForUserIds: {
    type: Array as PropType<number[]>,
    default: () => []
  },
  role: {
    type: String,
    required: true
  },
  isFloatingVideoFeedMinimizedIfNoVideo: {
    type: Boolean
  },
  isDefaultEmojiHidden: {
    type: Boolean
  },
  isChatDisabled: {
    type: Boolean
  },
})

// state
const isLoaded = ref(false)

// computed
const videoRoom = computed(() =>
  videoRoomStore().entries.find(
    (i: any) =>
      i.video_roomable_id == props.session.sessionable_id &&
      i.video_roomable_type == props.session.sessionable_type
  )
)
const authVideoRoomUser = computed(() =>
  videoRoomUserStore().entries.find(
    (i: any) =>
      i.user_id == authStore().user?.user_id && i.video_room_id == videoRoom.value?.video_room_id
  )
)
const sessionAttendance = computed(() =>
  sessionAttendanceStore().entries.find(
    (i) => i.user_id == authStore().user?.user_id && i.session_id == props.session.session_id
  )
)

// methods
async function createCreateVideoRoomUser() {
  if (!authVideoRoomUser.value) {
    const form = new Form({
      video_room_id: videoRoom.value?.video_room_id,
      user_id: authStore().user?.user_id
    })

    await videoRoomUserStore().post(form)
    .catch(() => {})
  }

  isLoaded.value = true
}
async function attend() {
  if (!sessionAttendance.value) {
    const form = new Form({
      session_id: props.session.session_id,
      user_id: authStore().user?.user_id,
      role: props.role,
      eager_loads: ['timers']
    })

    sessionAttendanceStore().post(form)
  }
}

onMounted(async () => {
  // fetch session attendances
  await sessionAttendanceStore().get({
    params: {
      session_id: props.session.session_id,
      not_paginated: true,
      eager_loads: ['timers']
    }
  })
  await createCreateVideoRoomUser()
  sessionStore().join(props.session.session_id)
})

onUnmounted(() => {
  sessionStore().leave(props.session.session_id)
})
</script>
