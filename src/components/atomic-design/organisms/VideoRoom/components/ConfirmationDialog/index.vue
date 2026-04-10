<template>
  <div class="h-full flex items-center">
    <div v-if="isPermissionDenied" class="mx-auto text-center max-w-[400px] dark:text-black-400">
      <div class="mb-3">
        <Fa class="mx-auto text-[50px] text-danger" :icon="['fal', 'circle-exclamation']" />
      </div>
      Permission Denied. Please allow access to your camera and microphone.
    </div>
    <div v-if="isDeviceNotFound" class="mx-auto text-center max-w-[400px] dark:text-black-400">
      <div class="mb-3">
        <Fa class="mx-auto text-[50px] text-danger" :icon="['fal', 'circle-exclamation']" />
      </div>
      Unable to detect your microphone. Please check if your microphone is plugged in properly.
    </div>
    <div v-if="isUnknownError" class="mx-auto text-center max-w-[400px] dark:text-black-400">
      <div class="mb-3">
        <Fa class="mx-auto text-[50px] text-danger" :icon="['fal', 'circle-exclamation']" />
      </div>
      Something went wrong. Unable to access your camera and microphone.
    </div>
    <div v-else-if="isReady" class="mx-auto w-[1200px]">
      <div class="flex items-center border-b px-6 py-4 dark:border-b-gray-600">
        <div class="font-bold text-gray-900 dark:text-white">
          Choose video and audio options
          <div class="text-sm text-gray-500 dark:text-black-400">Click <b>Join Room</b> afterwards.</div>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4 p-4">
        <div>
          <div class="bg-gray-500 rounded dark:bg-black-600">
            <VideoPreview />
            <div class="p-3 flex border-t border-gray-600 dark:border-t-gray-600">
              <VideoToggle />
              <AudioToggle class="border-l pl-4 dark:border-l-gray-600" />
            </div>
          </div>
        </div>
        <Setting />
      </div>
      <div class="border-t flex p-4 dark:border-t-gray-600">
        <div class="ml-auto">
          <Button @click="cancel" size="xl" color="light" class="mr-2">Cancel</Button>
          <Button @click="join" size="xl" color="default">Join Room</Button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'
import { Button } from 'flowbite-vue'

// store
import { videoRoomStore } from '@/stores/video_room/video_room'

// relative components
import VideoPreview from './components/VideoPreview.vue'
import VideoToggle from './components/VideoToggle.vue'
import AudioToggle from './components/AudioToggle.vue'
import Setting from './components/Settings/index.vue'
import { useRouter } from 'vue-router'
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'
import { authStore } from '@/stores/auth'
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'
// @ts-ignore
import useVirtualBackgrounds from '@/composables/utils/VideoRoom/useVirtualBackgrounds'
// @ts-ignore
import { getUserSelectedBackground } from '@/composables/utils/VideoRoom/useVirtualBackgrounds'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  leaveUrl: {
    type: [Object, String]
  }
})

const emit = defineEmits(['joined'])

// state
const isPermissionDenied = ref(false)
const isDeviceNotFound = ref(false)
const isUnknownError = ref(false)
const router = useRouter()

// computed
const isReady = computed(() => videoRoomStore().mediaDeviceManager?.isReady)
const authVideoRoomUser = computed(() =>
  videoRoomUserStore().entries.find(
    (i) =>
      i.video_room_id == props.videoRoom.video_room_id && i.user_id == authStore().user?.user_id
  )
)

// methods
function cancel() {
  router.push(props.leaveUrl || { name: 'dashboard' })
}
function join() {
  emit('joined')
  videoRoomStore().initiateWebrtc(props.videoRoom.video_room_id, {
    servers: props.videoRoom.video_roomable_type == 'huddle' && props.videoRoom.video_roomable_id == 112 ? ['wss://webrtc.okrx.app'] : [],
  })

  // update video room user is_microphone_enabled and is_camera_enabled
  const form = new Form({
    is_camera_on: videoRoomStore().mediaDeviceManager?.isCameraEnabled,
    is_microphone_on: videoRoomStore().mediaDeviceManager?.isMicrophoneEnabled
  })
  videoRoomUserStore().patch(authVideoRoomUser.value?.video_room_user_id || 0, form)
}

const {
  fetchOrgBackgrounds,
  fetchCustomBackgrounds,
  defaultOrgBackground,
  predefinedBackgrounds,
  orgBackgrounds,
  uploadedBackgrounds
} = useVirtualBackgrounds()

onMounted(async () => {
  videoRoomStore().initializeMediaDeviceManager()
  videoRoomStore().mediaDeviceManager?.on('permissionDenied', () => {
    isPermissionDenied.value = true
  })
  videoRoomStore().mediaDeviceManager?.on('deviceNotFound', () => {
    isDeviceNotFound.value = true
  })
  videoRoomStore().mediaDeviceManager?.on('unknownError', () => {
    isUnknownError.value = true
  })

  await Promise.all([fetchOrgBackgrounds(), fetchCustomBackgrounds()])

  const allValidValues = [
    ...predefinedBackgrounds.value,
    ...orgBackgrounds.value,
    ...uploadedBackgrounds.value
  ].map((bg) => bg.value).filter(Boolean)

  const userSelection = getUserSelectedBackground()

  if (userSelection !== undefined) {
    if (userSelection === null) {
      videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(false)
    } else if (allValidValues.includes(userSelection)) {
      videoRoomStore().mediaDeviceManager?.setVirtualBackground(userSelection)
      videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(true)
    } else if (defaultOrgBackground.value?.value) {
      videoRoomStore().mediaDeviceManager?.setVirtualBackground(defaultOrgBackground.value.value)
      videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(true)
    } else {
      videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(false)
    }
  } else if (defaultOrgBackground.value?.value) {
    videoRoomStore().mediaDeviceManager?.setVirtualBackground(defaultOrgBackground.value.value)
    videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(true)
  }
})
</script>
