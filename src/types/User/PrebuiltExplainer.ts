import type PrebuiltExplainerType from '@/enum/modules/prebuilt_explainer/PrebuiltExplainerType'

type UserPrebuiltExplainerStatus = {
  seen: boolean
  type_of_explainer: PrebuiltExplainerType
  is_navigated: boolean
}

type UserPrebuiltExplainerPayload = {
  type_of_explainer: PrebuiltExplainerType
  is_navigated: boolean
}

export type {
  UserPrebuiltExplainerPayload,
  UserPrebuiltExplainerStatus,
}
