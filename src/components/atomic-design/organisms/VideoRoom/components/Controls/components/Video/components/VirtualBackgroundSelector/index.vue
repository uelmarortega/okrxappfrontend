<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="isVisible"
        @click="isVisible = false"
        class="fixed z-50 bg-gray-950/50 h-full w-full top-0 left-0 dark:bg-black-800/50"
      ></div>
    </Transition>
    <Transition name="slide">
      <div v-if="isVisible" class="fixed top-0 right-0 z-50 flex h-full w-[360px] flex-col bg-white shadow dark:bg-black-700">
        <div class="flex shrink-0 items-center justify-between border-b p-4 dark:border-b-gray-600">
          <div class="text-lg font-bold dark:text-white">Change Background</div>
          <div class="cursor-pointer dark:text-black-400 dark:hover:text-white" @click="isVisible = false">
            <Fa :icon="['fal', 'times']" />
          </div>
        </div>
        <div class="flex-1 overflow-y-auto overflow-x-hidden p-4">
          <VideoFeed
            :video-room-user="videoRoomStore().authVideoRoomUser"
            class="h-[220px] w-[330px] mb-5"
          />

          <div class="mb-3 dark:text-black-400">Select a background</div>
          <div class="mb-5">
            <div class="mb-3 text-sm font-semibold dark:text-white">Default Backgrounds</div>
            <div class="grid grid-cols-3 gap-3">
              <BackgroundItem
                class="mb-0"
                :background="background"
                v-for="background in predefinedBackgrounds"
                :key="background.value || background.label"
              />
            </div>
          </div>

          <div v-if="orgBackgrounds.length" class="mb-5">
            <div class="mb-3 text-sm font-semibold dark:text-white">Organization Backgrounds</div>
            <div class="grid grid-cols-3 gap-3">
              <BackgroundItem
                class="mb-0"
                :background="background"
                v-for="background in orgBackgrounds"
                :key="background.value || background.label"
              />
            </div>
          </div>

          <div>
            <div class="mb-2 flex items-center justify-between gap-3">
              <div class="text-sm font-semibold dark:text-white">Your Backgrounds</div>
              <div>
                <input
                  ref="fileInput"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  class="hidden"
                  @change="handleBackgroundUpload"
                />
                <Button
                  size="sm"
                  variant="light"
                  class="inline-flex items-center gap-2 dark:text-white dark:border-gray-600"
                  :disabled="isUploadingBackground"
                  @click="openFilePicker"
                >
                  <Spinner v-if="isUploadingBackground" size="4" />
                  <Fa v-else :icon="['fal', 'upload']" />
                  {{ isUploadingBackground ? 'Uploading...' : 'Upload Image' }}
                </Button>
              </div>
            </div>
            <div class="mb-3 text-xs text-gray-500 dark:text-black-400">
              JPG, PNG, or WEBP up to 10MB
            </div>
            <div v-if="uploadedBackgrounds.length" class="grid grid-cols-3 gap-3">
              <BackgroundItem
                class="mb-0"
                :background="background"
                deletable
                v-for="background in uploadedBackgrounds"
                :key="background.value || background.label"
                @delete="handleRemoveUploadedBackground"
              />
            </div>
            <div v-else class="rounded border border-dashed border-gray-200 px-3 py-4 text-sm text-gray-500 dark:border-gray-600 dark:text-black-400">
              Uploaded backgrounds will appear here.
            </div>
          </div>
        </div>
      </div>
    </Transition>
    <div></div>
  </Teleport>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'
import Swal from 'sweetalert2'

declare const toast: any

import { Spinner } from 'flowbite-vue'
// @ts-ignore
import Button from '@/components/atomic-design/atoms/Button.vue'
// @ts-ignore
import useVirtualBackgrounds from '@/composables/utils/VideoRoom/useVirtualBackgrounds'
// @ts-ignore
import type { VirtualBackgroundOption } from '@/composables/utils/VideoRoom/useVirtualBackgrounds'

// relative components
// @ts-ignore
import BackgroundItem from './components/BackgroundItem.vue'
// @ts-ignore
import VideoFeed from '../../../../../VideoFeed/index.vue'
// @ts-ignore
import { videoRoomStore } from '@/stores/video_room/video_room'

const { uploadCustomBackground, predefinedBackgrounds, uploadedBackgrounds, orgBackgrounds, removeCustomBackground, fetchCustomBackgrounds, fetchOrgBackgrounds } = useVirtualBackgrounds()

// state
const isVisible = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)
const isUploadingBackground = ref(false)

onMounted(() => {
  fetchCustomBackgrounds()
  fetchOrgBackgrounds()
})

// methods
function show() {
  isVisible.value = true
}

function openFilePicker() {
  fileInput.value?.click()
}

async function handleBackgroundUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) {
    return
  }

  isUploadingBackground.value = true

  try {
    const background = await uploadCustomBackground(file)

    if (background.value) {
      videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(true)
      videoRoomStore().mediaDeviceManager?.setVirtualBackground(background.value)
    }
  } catch (error: any) {
    toast.error(error?.message || 'Unable to upload virtual background.', {
      position: 'top-right',
    })
  } finally {
    isUploadingBackground.value = false
    target.value = ''
  }
}

function handleRemoveUploadedBackground(background: VirtualBackgroundOption) {
  if (!background.id) {
    return
  }

  Swal.fire({
    title: 'Remove uploaded background?',
    text: 'This uploaded background will be removed from your list.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Remove'
  }).then(async (result) => {
    if (!result.isConfirmed) {
      return
    }

    try {
      await removeCustomBackground(background.id!)

      if (videoRoomStore().mediaDeviceManager?.virtualBackground === background.value) {
        videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(false)
      }
    } catch {
      toast.error('Unable to remove uploaded background.', {
        position: 'top-right',
      })
    }
  })
}

defineExpose({
  show
})
</script>
<style scoped lang="scss">
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/*
  Enter and leave animations can use different
  durations and timing functions.
*/
.slide-enter-active {
  transition: all 0.3s ease-out;
}

.slide-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(20px);
  opacity: 0;
}
</style>
