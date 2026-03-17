enum PrebuiltExplainerType {
  Scoreboard = 'scoreboard',
}

const PREBUILT_EXPLAINER_OPEN_EVENT = 'prebuilt-explainer:open'

const SupportedPrebuiltExplainerTypes = [
  PrebuiltExplainerType.Scoreboard,
] as const

export default PrebuiltExplainerType
export {
  PREBUILT_EXPLAINER_OPEN_EVENT,
  SupportedPrebuiltExplainerTypes,
}
