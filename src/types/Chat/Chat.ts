import type { EmojiReaction } from "../Emoji/EmojiReaction"

type Chat = {
  chat_id: number
  user_id: number
  reply_chat_id: number

  chatable_id: number
  chatable_type: string

  message: string
  created_at: string
  updated_at: string

  emoji_reactions: EmojiReaction[]
}

export type { Chat }
