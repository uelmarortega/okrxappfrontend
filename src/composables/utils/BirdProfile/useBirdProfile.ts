import type { User } from '@/types/User/User'

export default function useBirdProfile() {
  function getBirdProfileStr(user: User) {
    return user.bird_profile?.profile_result
  }

  return {
    getBirdProfileStr,
  }
}
