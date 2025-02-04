import type { User } from '@/types/User/User'

export default function useLoveLanguage() {
  const scores = [
    {
      name: 'Acts of Service',
      picture_name: 'acts_of_service',
      condition: 'acts_of_service_score',
      value: null
    },
    {
      name: 'Physical Touch',
      picture_name: 'physical_touch',
      condition: 'physical_touch_score',
      value: null
    },
    {
      name: 'Quality Time',
      picture_name: 'quality_time',
      condition: 'quality_time_score',
      value: null
    },
    {
      name: 'Receiving Gifts',
      picture_name: 'receiving_gifts',
      condition: 'receiving_gifts_score',
      value: null
    },
    {
      name: 'Words of Affirmation',
      picture_name: 'words_of_affirmation',
      condition: 'words_of_affirmation_score',
      value: null
    }
  ]

  function getLoveLanguageStr(user: User) {
    const primary = scores.find(i => i.picture_name === user.love_language?.primary)
    const secondary = scores.find(i => i.picture_name === user.love_language?.secondary)

    return primary && secondary ? `${primary.name} and ${secondary.name}` : ''
  }

  return {
    getLoveLanguageStr,
  }
}
