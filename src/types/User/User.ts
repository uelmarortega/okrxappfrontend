import type { Profile } from "./Profile"

type User = {
  user_id: number,
  email: string,

  picture_url: string,

  profile?: Profile
}

export type { User }
