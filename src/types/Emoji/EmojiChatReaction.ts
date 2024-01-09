import type { User } from "../User/User"
import type { Chat } from "../Chat/Chat"
type EmojiChatReaction = {
  emoji_chat_reaction_id: number
  chat_id: number
  user_id: number

  name: string

  created_at: string
  updated_at: string

  user: User,
  chat: Chat

}

export type { EmojiChatReaction }
