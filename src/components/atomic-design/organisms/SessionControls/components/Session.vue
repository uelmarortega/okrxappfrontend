<template>
  <div>
    <VideoRoomVue @joined="attend" v-if="videoRoom && isLoaded" :videoRoom="videoRoom" :disableFloatingVideoFeedForUserIds="disableFloatingVideoFeedForUserIds" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, onMounted } from "vue";

// common components
import VideoRoomVue from '@/components/atomic-design/organisms/VideoRoom/index.vue'

// stores
import { videoRoomStore } from "@/stores/video_room/video_room";
import { videoRoomUserStore } from "@/stores/video_room/video_room_user";
import { authStore } from "@/stores/auth";

// types
import type { VideoRoom } from "@/types/VideoRoom/VideoRoom";
import type { Session } from "@/types/Session/Session";
import type { VideoRoomUser } from "@/types/VideoRoom/VideoRoomUser";
import { sessionAttendanceStore } from "@/stores/session/session_attendance";

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  disableFloatingVideoFeedForUserIds: {
    type: Array as PropType<number[]>,
    default: () => ([])
  },
  role: {
    type: String,
    required: true
  },
})

// state
const isLoaded = ref(false)

// computed
const videoRoom = computed<VideoRoom>(() => videoRoomStore().entries.find((i: any) => i.video_roomable_id == props.session.sessionable_id && i.video_roomable_type == props.session.sessionable_type))
const authVideoRoomUser = computed<VideoRoomUser>(() => videoRoomUserStore().entries.find((i: any) => i.user_id == authStore().user.user_id && i.video_room_id == videoRoom.value?.video_room_id))
const sessionAttendance = computed(() => sessionAttendanceStore().entries.find((i) => i.user_id == authStore().user.user_id && i.session_id == props.session.session_id))

// functions
async function createCreateVideoRoomUser() {
  if (!authVideoRoomUser.value) {
    const form = new Form({
      video_room_id: videoRoom.value?.video_room_id,
      user_id: authStore().user.user_id,
    })

    await videoRoomUserStore().post(form)
  }

  isLoaded.value = true
}
async function attend() {
  // fetch session attendances
  await sessionAttendanceStore().get({
    params: {
      session_id: props.session.session_id,
      not_paginated: true
    }
  })
  
  if (!sessionAttendance.value) {
    const form = new Form({
      session_id: props.session.session_id,
      user_id: authStore().user.user_id,
      role: props.role,
    })

    sessionAttendanceStore().post(form)
  }
}

onMounted(() => {
  createCreateVideoRoomUser()
})
</script>