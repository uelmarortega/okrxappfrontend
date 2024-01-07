import type { EmojiChatReaction } from '@/types/Emoji/EmojiChatReaction'

type Chat = {
  chat_id: number
  user_id: number
  reply_chat_id: number

  chatable_id: number
  chatable_type: string

  message: string
  created_at: string
  updated_at: string

  emoji_chat_reactions: EmojiChatReaction[]
}

export type { Chat }
