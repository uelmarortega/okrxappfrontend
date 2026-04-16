import { computed } from 'vue'

import DefaultVirtualBackgrounds from '@/enum/modules/video_room/DefaultVirtualBackgrounds'
import { useFileUploader } from '@/composables/utils/File/useFileUploader'
import { fileStore } from '@/stores/file/file'
import { virtualBackgroundStore } from '@/stores/video_room/virtual_background'
import type { VirtualBackground } from '@/types/VideoRoom/VirtualBackground'

export type VirtualBackgroundOption = {
  value: string | null
  label: string
  isCustom?: boolean
  isOrganization?: boolean
  isDefault?: boolean
  id?: number
}

const MAX_FILE_SIZE = 10 * 1024 * 1024
const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const USER_SELECTED_BG_KEY = 'video_room_user_selected_background'

export function saveUserSelectedBackground(value: string | null) {
  if (value) {
    window.localStorage.setItem(USER_SELECTED_BG_KEY, value)
  } else {
    window.localStorage.setItem(USER_SELECTED_BG_KEY, 'none')
  }
}

export function getUserSelectedBackground(): string | null | undefined {
  const stored = window.localStorage.getItem(USER_SELECTED_BG_KEY)
  if (stored === null) return undefined
  if (stored === 'none') return null
  return stored
}

const defaultVirtualBackgrounds: VirtualBackgroundOption[] = [
  { value: null, label: 'None' },
  { value: DefaultVirtualBackgrounds.systemBlur, label: 'Blur' },
  { value: DefaultVirtualBackgrounds.goTeam1, label: 'GoTeam 1' },
  { value: DefaultVirtualBackgrounds.goTeam2, label: 'GoTeam 2' },
  { value: DefaultVirtualBackgrounds.multiplai1, label: 'Multiplai 1' },
  { value: DefaultVirtualBackgrounds.multiplai2, label: 'Multiplai 2' },
  { value: DefaultVirtualBackgrounds.homeOffice, label: 'Home Office' }
]

export function resolveBackgroundUrl(entry: VirtualBackground): string {
  if (entry.file?.route) {
    return `${import.meta.env.VITE_BACKEND_URL}${entry.file.route}`
  }
  return ''
}

export function formatBackgroundLabel(fileName: string) {
  const label = fileName.replace(/\.[^/.]+$/, '').trim()

  if (!label) {
    return 'Custom background'
  }

  return label.length > 24 ? `${label.slice(0, 24).trim()}...` : label
}

export function validateBackgroundFile(file: File) {
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    throw new Error('File type not supported. Please upload a JPG, PNG, or WEBP image.')
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('File size exceeds 10MB limit.')
  }
}

async function uploadFile(file: File): Promise<any> {
  const uploadResponse: any = await useFileUploader().uploadFile(file)
  const form = new Form({
    name: file.name,
    mime: file.type,
    size: file.size,
    file_key: uploadResponse.key
  })
  const storedFile: any = await fileStore().post(form)
  return storedFile
}

async function fetchCustomBackgrounds() {
  await virtualBackgroundStore().get({
    params: { virtual_backgroundable_type: 'user', eager_loads: ['file'] }
  })
}

async function fetchOrgBackgrounds() {
  await virtualBackgroundStore().get({
    params: { virtual_backgroundable_type: 'organization', eager_loads: ['file'] }
  })
}

async function uploadCustomBackground(file: File): Promise<VirtualBackgroundOption> {
  validateBackgroundFile(file)

  const storedFile = await uploadFile(file)

  const bgForm = new Form({
    virtual_backgroundable_type: 'user',
    file_id: storedFile.file_id,
    label: formatBackgroundLabel(file.name),
    eager_loads: ['file']
  })
  const saved: any = await virtualBackgroundStore().post(bgForm)

  if (!saved.file) {
    saved.file = storedFile
    virtualBackgroundStore().insert({ ...saved })
  }

  return mapEntry(saved)
}

async function uploadOrgBackground(file: File): Promise<VirtualBackgroundOption> {
  validateBackgroundFile(file)

  const storedFile = await uploadFile(file)

  const bgForm = new Form({
    virtual_backgroundable_type: 'organization',
    file_id: storedFile.file_id,
    label: formatBackgroundLabel(file.name),
    eager_loads: ['file']
  })
  const saved: any = await virtualBackgroundStore().post(bgForm)

  if (!saved.file) {
    saved.file = storedFile
    virtualBackgroundStore().insert({ ...saved })
  }

  return mapEntry(saved)
}

async function removeCustomBackground(id: number) {
  await virtualBackgroundStore().delete(id)
}

async function removeOrgBackground(id: number) {
  await virtualBackgroundStore().delete(id)
}

async function setDefaultOrgBackground(id: number) {
  const store = virtualBackgroundStore()

  store.entries.forEach((entry: any) => {
    if (entry.virtual_backgroundable_type === 'organization') {
      entry.is_default = entry.id === id
    }
  })

  await store.patch(id, new Form({ is_default: true }))
}

function mapEntry(entry: VirtualBackground): VirtualBackgroundOption {
  const isOrg = entry.virtual_backgroundable_type === 'organization'
  return {
    id: entry.id,
    value: resolveBackgroundUrl(entry),
    label: entry.label,
    isCustom: true,
    isOrganization: isOrg,
    isDefault: isOrg ? entry.is_default : false
  }
}

export default function useVirtualBackgrounds() {
  const store = virtualBackgroundStore()

  const predefinedBackgrounds = computed(() => defaultVirtualBackgrounds)

  const orgBackgrounds = computed<VirtualBackgroundOption[]>(() =>
    store.entries
      .filter((e: VirtualBackground) => e.virtual_backgroundable_type === 'organization')
      .map(mapEntry)
  )

  const defaultOrgBackground = computed<VirtualBackgroundOption | null>(() =>
    orgBackgrounds.value.find((bg) => bg.isDefault) ?? null
  )

  const uploadedBackgrounds = computed<VirtualBackgroundOption[]>(() =>
    store.entries
      .filter((e: VirtualBackground) => e.virtual_backgroundable_type === 'user')
      .map(mapEntry)
  )

  const virtualBackgrounds = computed(() => [
    ...predefinedBackgrounds.value,
    ...orgBackgrounds.value,
    ...uploadedBackgrounds.value
  ])

  return {
    predefinedBackgrounds,
    orgBackgrounds,
    defaultOrgBackground,
    uploadedBackgrounds,
    uploadCustomBackground,
    uploadOrgBackground,
    removeCustomBackground,
    removeOrgBackground,
    setDefaultOrgBackground,
    fetchCustomBackgrounds,
    fetchOrgBackgrounds,
    virtualBackgrounds
  }
}
