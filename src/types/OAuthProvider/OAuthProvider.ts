import type { User } from "../User/User"

type OAuthProvider = {
  oauth_provider_id: number
  provider: string

  user_id: number
  provider_user_id: number

  user: User
}

export type { OAuthProvider }
