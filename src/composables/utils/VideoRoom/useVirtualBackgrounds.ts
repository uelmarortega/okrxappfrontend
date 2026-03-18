import { computed, ref } from 'vue'

import DefaultVirtualBackgrounds from '@/enum/modules/video_room/DefaultVirtualBackgrounds'
import { useFileUploader } from '@/composables/utils/File/useFileUploader'
import { fileStore } from '@/stores/file/file'

export type VirtualBackgroundOption = {
  value: string | null
  label: string
  isCustom?: boolean
}

const CUSTOM_BACKGROUNDS_STORAGE_KEY = 'video_room_custom_backgrounds'
const MAX_FILE_SIZE = 10 * 1024 * 1024
const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

const defaultVirtualBackgrounds: VirtualBackgroundOption[] = [
  { value: null, label: 'None' },
  { value: DefaultVirtualBackgrounds.systemBlur, label: 'Blur' },
  { value: DefaultVirtualBackgrounds.goTeam1, label: 'GoTeam 1' },
  { value: DefaultVirtualBackgrounds.goTeam2, label: 'GoTeam 2' },
  { value: DefaultVirtualBackgrounds.multiplai1, label: 'Multiplai 1' },
  { value: DefaultVirtualBackgrounds.multiplai2, label: 'Multiplai 2' },
  { value: DefaultVirtualBackgrounds.homeOffice, label: 'Home Office' }
]

const customBackgrounds = ref<VirtualBackgroundOption[]>(loadCustomBackgrounds())

function loadCustomBackgrounds(): VirtualBackgroundOption[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const backgrounds = JSON.parse(
      window.localStorage.getItem(CUSTOM_BACKGROUNDS_STORAGE_KEY) || '[]'
    )

    if (!Array.isArray(backgrounds)) {
      return []
    }

    return backgrounds
      .map((background) => normalizeCustomBackground(background))
      .filter((background): background is VirtualBackgroundOption => background != null)
  } catch (error) {
    console.error('Unable to load custom virtual backgrounds', error)
    return []
  }
}

function normalizeCustomBackground(background: unknown): VirtualBackgroundOption | null {
  if (!background || typeof background !== 'object') {
    return null
  }

  const { value, label } = background as { value?: unknown; label?: unknown }

  if (typeof value !== 'string' || value.trim() === '') {
    return null
  }

  return {
    value,
    label: typeof label === 'string' && label.trim() ? label.trim() : 'Custom background',
    isCustom: true
  }
}

function persistCustomBackgrounds() {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(
    CUSTOM_BACKGROUNDS_STORAGE_KEY,
    JSON.stringify(customBackgrounds.value)
  )
}

function formatBackgroundLabel(fileName: string) {
  const label = fileName.replace(/\.[^/.]+$/, '').trim()

  if (!label) {
    return 'Custom background'
  }

  return label.length > 24 ? `${label.slice(0, 24).trim()}...` : label
}

function validateBackgroundFile(file: File) {
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    throw new Error('File type not supported. Please upload a JPG, PNG, or WEBP image.')
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('File size exceeds 10MB limit.')
  }
}

function saveCustomBackground(background: VirtualBackgroundOption) {
  customBackgrounds.value = [
    background,
    ...customBackgrounds.value.filter((item) => item.value !== background.value)
  ]

  persistCustomBackgrounds()

  return background
}

function removeCustomBackground(value: string) {
  customBackgrounds.value = customBackgrounds.value.filter((item) => item.value !== value)
  persistCustomBackgrounds()
}

async function uploadCustomBackground(file: File) {
  validateBackgroundFile(file)

  const uploadResponse: any = await useFileUploader().uploadFile(file)
  const form = new Form({
    name: file.name,
    mime: file.type,
    size: file.size,
    file_key: uploadResponse.key
  })
  const storedFile: any = await fileStore().post(form)

  return saveCustomBackground({
    value: import.meta.env.VITE_BACKEND_URL + storedFile.route,
    label: formatBackgroundLabel(file.name),
    isCustom: true
  })
}

export default function useVirtualBackgrounds() {
  const predefinedBackgrounds = computed(() => defaultVirtualBackgrounds)
  const uploadedBackgrounds = computed(() => customBackgrounds.value)
  const virtualBackgrounds = computed(() => [
    ...predefinedBackgrounds.value,
    ...uploadedBackgrounds.value
  ])

  return {
    customBackgrounds,
    predefinedBackgrounds,
    uploadedBackgrounds,
    removeCustomBackground,
    uploadCustomBackground,
    virtualBackgrounds
  }
}
