<template>
  <div>
    <div class="text-lg mb-3 dark:text-black-400">Virtual Background</div>

    <ButtonGroups v-model="activeTab" :options="tabs" size="sm" class="mb-4" />

    <div v-if="activeTab === 'default'">
      <div class="mb-3 text-sm font-semibold dark:text-white">Default Backgrounds</div>
      <div class="max-h-[220px] overflow-y-auto pr-1">
        <div class="grid grid-cols-3 gap-3">
          <BackgroundItem
            class="mb-0"
            :background="background"
            v-for="background in predefinedBackgrounds"
            :key="background.value || background.label"
          />
        </div>
      </div>
    </div>

    <div v-else>
      <div class="max-h-[320px] overflow-y-auto pr-1 space-y-4">
        <div v-if="orgBackgrounds.length">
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
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Swal from 'sweetalert2'

declare const toast: any

import { Spinner } from 'flowbite-vue'
// @ts-ignore
import Button from '@/components/atomic-design/atoms/Button.vue'
// @ts-ignore
import ButtonGroups from '@/components/atomic-design/atoms/ButtonGroups.vue'
// @ts-ignore
import useVirtualBackgrounds from '@/composables/utils/VideoRoom/useVirtualBackgrounds'
// @ts-ignore
import type { VirtualBackgroundOption } from '@/composables/utils/VideoRoom/useVirtualBackgrounds'
// @ts-ignore
import { videoRoomStore } from '@/stores/video_room/video_room'

// relative components
// @ts-ignore
import BackgroundItem from './components/BackgroundItem.vue'

const { predefinedBackgrounds, uploadedBackgrounds, orgBackgrounds, uploadCustomBackground, removeCustomBackground, fetchCustomBackgrounds, fetchOrgBackgrounds } = useVirtualBackgrounds()

onMounted(() => {
  fetchCustomBackgrounds()
  fetchOrgBackgrounds()
})

const tabs = [
  { label: 'Default', value: 'default' },
  { label: 'Uploaded', value: 'uploaded' }
]

const activeTab = ref('default')
const fileInput = ref<HTMLInputElement | null>(null)
const isUploadingBackground = ref(false)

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
</script>
