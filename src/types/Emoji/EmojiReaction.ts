import type { CustomEmoji } from "./CustomEmoji"
import type { User } from "../User/User"

type EmojiReaction = {
  emoji_reaction_id: number
  user_id: number

  custom_emoji_id: number
  reactionable_id: number
  reactionable_type: string
  unicode: string

  created_at: string
  updated_at: string

  custom_emoji: CustomEmoji,
  user: User

}

export type { EmojiReaction }
