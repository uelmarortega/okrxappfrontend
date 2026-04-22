import { authStore } from '@/stores/auth'

export default function useBetaAccess() {
  // users with beta access
  const user_emails = [
    'fiona.kesby@go.team',
    'matt@go.team',
    'uelmar.ortega@go.team',
    'jelly.japsay@go.team',
    'jovet.broa@go.team',
  ]

  function hasBetaAccess() {
    return user_emails.includes(authStore().user?.email || '')
  }

  return {
    hasBetaAccess
  }
}
