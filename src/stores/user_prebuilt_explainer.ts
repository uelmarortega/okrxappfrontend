import axios from 'axios'
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

// stores
import { authStore } from '@/stores/auth'

// types
import type {
  UserPrebuiltExplainerPayload,
  UserPrebuiltExplainerStatus,
} from '@/types/User/PrebuiltExplainer'
import type PrebuiltExplainerType from '@/enum/modules/prebuilt_explainer/PrebuiltExplainerType'

export const prebuiltExplainerStore = defineStore('prebuilt_explainer', () => {
  const entries = ref<Record<string, UserPrebuiltExplainerStatus>>({})
  const loading = ref<Record<string, boolean>>({})

  const currentOrganizationId = computed(
    () => authStore().currentOrganization?.organization_id ?? null
  )

  function makeDefaultStatus(
    type_of_explainer: PrebuiltExplainerType
  ): UserPrebuiltExplainerStatus {
    return {
      seen: false,
      type_of_explainer,
      is_navigated: false,
    }
  }

  function getEntryKey(type_of_explainer: PrebuiltExplainerType) {
    if (currentOrganizationId.value == null) {
      return null
    }

    return `${currentOrganizationId.value}:${type_of_explainer}`
  }

  function normalizeStatus(
    response: Partial<UserPrebuiltExplainerStatus> | undefined,
    type_of_explainer: PrebuiltExplainerType
  ): UserPrebuiltExplainerStatus {
    return {
      seen: response?.seen ?? false,
      type_of_explainer: response?.type_of_explainer ?? type_of_explainer,
      is_navigated: response?.is_navigated ?? false,
    }
  }

  function extractStatusPayload(
    response: Partial<UserPrebuiltExplainerStatus> | { data?: Partial<UserPrebuiltExplainerStatus> } | undefined
  ): Partial<UserPrebuiltExplainerStatus> | undefined {
    if (!response) {
      return undefined
    }

    const resourceResponse = response as { data?: Partial<UserPrebuiltExplainerStatus> }

    return resourceResponse.data ?? (response as Partial<UserPrebuiltExplainerStatus>)
  }

  function getStatus(type_of_explainer: PrebuiltExplainerType) {
    const key = getEntryKey(type_of_explainer)

    if (!key) {
      return null
    }

    return entries.value[key] || null
  }

  function isLoading(type_of_explainer: PrebuiltExplainerType) {
    const key = getEntryKey(type_of_explainer)

    if (!key) {
      return false
    }

    return !!loading.value[key]
  }

  async function fetchStatus(type_of_explainer: PrebuiltExplainerType) {
    const key = getEntryKey(type_of_explainer)

    if (!key) {
      return makeDefaultStatus(type_of_explainer)
    }

    loading.value[key] = true

    try {
      const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/prebuilt_explainers`, {
        params: {
          type_of_explainer,
        },
      })

      const status = normalizeStatus(extractStatusPayload(data), type_of_explainer)
      entries.value[key] = status

      return status
    } catch (error: any) {
      if (error?.response?.status === 404) {
        const status = makeDefaultStatus(type_of_explainer)
        entries.value[key] = status

        return status
      }

      throw error
    } finally {
      loading.value[key] = false
    }
  }

  async function markSeen(payload: UserPrebuiltExplainerPayload) {
    const key = getEntryKey(payload.type_of_explainer)

    if (!key) {
      return normalizeStatus(
        {
          seen: true,
          ...payload,
        },
        payload.type_of_explainer
      )
    }

    const { data } = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/prebuilt_explainers`, payload)

    const status = normalizeStatus(
      {
        seen: true,
        ...extractStatusPayload(data),
      },
      payload.type_of_explainer
    )

    entries.value[key] = status

    return status
  }

  return {
    entries,
    loading,
    getStatus,
    isLoading,
    fetchStatus,
    markSeen,
  }
})
