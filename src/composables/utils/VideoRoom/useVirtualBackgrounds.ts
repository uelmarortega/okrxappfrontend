import { computed } from 'vue'

import DefaultVirtualBackgrounds from '@/enum/modules/video_room/DefaultVirtualBackgrounds'
import { useFileUploader } from '@/composables/utils/File/useFileUploader'
import { fileStore } from '@/stores/file/file'
import { virtualBackgroundCustomStore } from '@/stores/video_room/virtual_background_custom'
import { virtualBackgroundOrgStore } from '@/stores/video_room/virtual_background_org'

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

export function resolveBackgroundUrl(filePath: string): string {
  return `${import.meta.env.VITE_BACKEND_URL}/${filePath}`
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

async function fetchCustomBackgrounds() {
  await virtualBackgroundCustomStore().get({ use_fetch_history: true })
}

async function fetchOrgBackgrounds() {
  await virtualBackgroundOrgStore().get({ use_fetch_history: true })
}

async function uploadCustomBackground(file: File): Promise<VirtualBackgroundOption> {
  validateBackgroundFile(file)

  const uploadResponse: any = await useFileUploader().uploadFile(file)
  const form = new Form({
    name: file.name,
    mime: file.type,
    size: file.size,
    file_key: uploadResponse.key
  })
  const storedFile: any = await fileStore().post(form)

  const filePath = storedFile.route.replace(/^\//, '')

  const bgForm = new Form({
    file_path: filePath,
    label: formatBackgroundLabel(file.name)
  })
  const savedBackground: any = await virtualBackgroundCustomStore().post(bgForm)

  return {
    id: savedBackground.virtual_background_custom_id,
    value: resolveBackgroundUrl(savedBackground.file_path),
    label: savedBackground.label,
    isCustom: true
  }
}

async function uploadOrgBackground(file: File): Promise<VirtualBackgroundOption> {
  validateBackgroundFile(file)

  const uploadResponse: any = await useFileUploader().uploadFile(file)
  const form = new Form({
    name: file.name,
    mime: file.type,
    size: file.size,
    file_key: uploadResponse.key
  })
  const storedFile: any = await fileStore().post(form)

  const filePath = storedFile.route.replace(/^\//, '')

  const bgForm = new Form({
    file_path: filePath,
    label: formatBackgroundLabel(file.name)
  })
  const savedBackground: any = await virtualBackgroundOrgStore().post(bgForm)

  return {
    id: savedBackground.virtual_background_org_id,
    value: resolveBackgroundUrl(savedBackground.file_path),
    label: savedBackground.label,
    isOrganization: true,
    isCustom: true,
    isDefault: savedBackground.is_default
  }
}

async function removeCustomBackground(id: number) {
  await virtualBackgroundCustomStore().delete(id)
}

async function removeOrgBackground(id: number) {
  await virtualBackgroundOrgStore().delete(id)
}

async function setDefaultOrgBackground(id: number) {
  virtualBackgroundOrgStore().entries.forEach((entry: any) => {
    entry.is_default = entry.virtual_background_org_id === id
  })

  await virtualBackgroundOrgStore().patch(id, new Form({ is_default: true }))
}

function mapOrgEntry(entry: any): VirtualBackgroundOption {
  return {
    id: entry.virtual_background_org_id,
    value: resolveBackgroundUrl(entry.file_path),
    label: entry.label,
    isCustom: true,
    isOrganization: true,
    isDefault: entry.is_default
  }
}

export default function useVirtualBackgrounds() {
  const predefinedBackgrounds = computed(() => defaultVirtualBackgrounds)

  const orgBackgrounds = computed<VirtualBackgroundOption[]>(() =>
    virtualBackgroundOrgStore().entries.map(mapOrgEntry)
  )

  const defaultOrgBackground = computed<VirtualBackgroundOption | null>(() =>
    orgBackgrounds.value.find((bg) => bg.isDefault) ?? null
  )

  const uploadedBackgrounds = computed<VirtualBackgroundOption[]>(() =>
    virtualBackgroundCustomStore().entries.map((entry) => ({
      id: entry.virtual_background_custom_id,
      value: resolveBackgroundUrl(entry.file_path),
      label: entry.label,
      isCustom: true
    }))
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
