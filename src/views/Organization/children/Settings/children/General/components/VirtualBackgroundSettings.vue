<template>
  <div class="space-y-3">
    <div v-if="!hideHeader">
      <div class="text-gray-800 dark:text-black-400 text-base font-bold">Virtual Backgrounds</div>
      <p v-if="isAdmin" class="text-sm text-gray-500 dark:text-black-400">
        Manage virtual backgrounds for your organization.
        These backgrounds will be available to all members during video calls.
      </p>
      <p v-else class="text-sm text-gray-500 dark:text-black-400">
        Virtual backgrounds set by your organization for use during video calls.
      </p>
    </div>

    <div v-admin class="flex items-center gap-3">
      <input ref="fileInput" type="file" accept="image/jpeg,image/png,image/webp" class="hidden"
        @change="handleUpload" />
      <button type="button"
        class="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 dark:bg-black-600 dark:border-gray-600 dark:text-white dark:hover:bg-black-500"
        :disabled="isUploading" @click="fileInput?.click()">
        <Spinner v-if="isUploading" size="4" />
        <Fa v-else :icon="['fal', 'upload']" />
        {{ isUploading ? 'Uploading...' : 'Upload Image' }}
      </button>
      <span class="text-xs text-gray-500 dark:text-black-400">JPG, PNG, or WEBP up to 10MB</span>
    </div>


    <div v-if="orgBackgrounds.length" class="grid grid-cols-4 gap-3">
      <div v-for="background in orgBackgrounds" :key="background.id" class="relative group">
        <div class="relative h-[160px] w-full border rounded overflow-hidden dark:border-gray-600"
          :class="{ 'ring-2 ring-indigo-500': background.isDefault }">
          <button v-admin v-tippy="{ content: 'Remove background', placement: 'top' }" type="button"
            class="absolute top-1 right-1 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-danger shadow-sm transition hover:bg-white opacity-0 group-hover:opacity-100 dark:bg-black-700/90 dark:text-white"
            @click.stop="handleRemove(background)">
            <Fa :icon="['fal', 'trash-alt']" class="text-[10px]" />
          </button>
          <button v-tippy="{ content: 'Preview', placement: 'top' }" type="button"
            class="absolute bottom-1 right-1 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-sm transition hover:bg-white opacity-0 group-hover:opacity-100 dark:bg-black-700/90 dark:text-white"
            @click.stop="openPreview(background)">
            <Fa :icon="['fal', 'expand']" class="text-[10px]" />
          </button>
          <div v-if="!loadedThumbnails[background.id!]"
            class="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-500"></div>
          <img class="h-full w-full object-cover rounded cursor-pointer" :src="background.value ?? undefined"
            :class="{ 'opacity-0': !loadedThumbnails[background.id!] }" @load="loadedThumbnails[background.id!] = true"
            @error="loadedThumbnails[background.id!] = true" @click="openPreview(background)" />
        </div>
        <div class="flex items-center gap-1 mt-1">
          <span v-if="background.isDefault"
            class="shrink-0 inline-flex items-center rounded bg-indigo-100 px-1 py-0.5 text-[10px] font-medium text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
            Default
          </span>
          <div v-tippy="{ content: background.label, placement: 'top' }"
            class="w-full truncate text-xs text-gray-600 dark:text-black-400">
            {{ background.label }}
          </div>
        </div>
      </div>
    </div>
    <div v-else
      class="rounded border border-dashed border-gray-200 px-3 py-4 text-sm text-gray-500 dark:border-gray-600 dark:text-black-400">
      No organization backgrounds uploaded yet.
    </div>

    <!-- Preview Modal -->
    <Modal ref="previewModal" @hidden="previewBackground = null">
      <div v-if="previewBackground" class="w-[600px] max-w-[90vw] rounded-lg bg-white shadow-xl dark:bg-black-700">
        <div class="flex items-center justify-between border-b p-4 dark:border-gray-600">
          <div class="flex items-center gap-2">
            <div class="text-lg font-bold dark:text-white truncate max-w-[400px]">{{ previewBackground.label }}</div>
            <span v-if="previewBackground.isDefault"
              class="shrink-0 inline-flex items-center rounded bg-indigo-100 px-1.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
              Default
            </span>
          </div>
          <button class="cursor-pointer text-gray-400 hover:text-gray-600 dark:text-black-400 dark:hover:text-white"
            @click="closePreview">
            <Fa :icon="['fal', 'times']" />
          </button>
        </div>
        <div class="p-4 relative">
          <div v-if="!isPreviewImageLoaded"
            class="w-full h-[300px] rounded-lg animate-pulse bg-gray-200 dark:bg-gray-600"></div>
          <img :src="previewBackground.value ?? undefined" :alt="previewBackground.label"
            class="w-full rounded-lg object-contain max-h-[60vh]"
            :class="{ 'invisible absolute': !isPreviewImageLoaded }" @load="isPreviewImageLoaded = true"
            @error="isPreviewImageLoaded = true" />
        </div>
        <div v-admin class="flex items-center justify-between border-t p-4 dark:border-gray-600">
          <button type="button"
            class="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-danger shadow-sm hover:bg-gray-50 dark:bg-black-600 dark:border-gray-600 dark:text-red-400 dark:hover:bg-black-500"
            @click="handleRemoveFromPreview">
            <Fa :icon="['fal', 'trash-alt']" />
            Remove
          </button>
          <button v-if="!previewBackground.isDefault" type="button"
            class="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
            :disabled="isSettingDefault" @click="handleSetAsDefault">
            <Fa :icon="['fal', 'check']" />
            {{ isSettingDefault ? 'Setting...' : 'Set as Default' }}
          </button>
          <span v-else
            class="inline-flex items-center gap-2 rounded-md bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
            <Fa :icon="['fal', 'check-circle']" />
            Current Default
          </span>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'

const props = withDefaults(defineProps<{ hideHeader?: boolean }>(), { hideHeader: false })

declare const toast: any
declare const Swal: any

import { Spinner } from 'flowbite-vue'
// @ts-ignore
import Modal from '@/components/atomic-design/molecules/Modal.vue'
// @ts-ignore
import useVirtualBackgrounds from '@/composables/utils/VideoRoom/useVirtualBackgrounds'
// @ts-ignore
import type { VirtualBackgroundOption } from '@/composables/utils/VideoRoom/useVirtualBackgrounds'

import usePermission from '@/composables/usePermission'

const {
  orgBackgrounds,
  uploadOrgBackground,
  removeOrgBackground,
  setDefaultOrgBackground,
  fetchOrgBackgrounds
} = useVirtualBackgrounds()

const fileInput = ref<HTMLInputElement | null>(null)
const loadedThumbnails = reactive<Record<number, boolean>>({})
const isUploading = ref(false)
const isSettingDefault = ref(false)
const isPreviewImageLoaded = ref(false)
const previewModal = ref<typeof Modal | null>(null)
const previewBackground = ref<VirtualBackgroundOption | null>(null)


const isAdmin = computed(() => usePermission().isAdmin())

onMounted(() => {
  fetchOrgBackgrounds()
})

function openPreview(background: VirtualBackgroundOption) {
  isPreviewImageLoaded.value = false
  previewBackground.value = background
  previewModal.value?.show()
}

function closePreview() {
  previewModal.value?.hide()
}

async function handleSetAsDefault() {
  if (!previewBackground.value?.id) {
    return
  }

  isSettingDefault.value = true

  try {
    await setDefaultOrgBackground(previewBackground.value.id)

    previewBackground.value = orgBackgrounds.value.find(
      (bg) => bg.id === previewBackground.value?.id
    ) ?? null

    toast.success('Default background updated.', { position: 'top-right' })
  } catch {
    toast.error('Unable to set default background.', {
      position: 'top-right',
    })
  } finally {
    isSettingDefault.value = false
  }
}

async function handleUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) {
    return
  }

  isUploading.value = true

  try {
    await uploadOrgBackground(file)
    toast.success('Background uploaded.', { position: 'top-right' })
  } catch (error: any) {
    toast.error(error?.message || 'Unable to upload background.', {
      position: 'top-right',
    })
  } finally {
    isUploading.value = false
    target.value = ''
  }
}

function handleRemove(background: VirtualBackgroundOption) {
  if (!background.id) {
    return
  }

  Swal.fire({
    title: 'Remove this background?',
    text: 'This background will no longer be available to organization members.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Remove'
  }).then(async (result: any) => {
    if (!result.isConfirmed) {
      return
    }

    try {
      await removeOrgBackground(background.id!)
      toast.success('Background removed.', { position: 'top-right' })
    } catch {
      toast.error('Unable to remove background.', {
        position: 'top-right',
      })
    }
  })
}

function handleRemoveFromPreview() {
  if (!previewBackground.value) {
    return
  }

  const background = previewBackground.value
  closePreview()
  handleRemove(background)
}
</script>
