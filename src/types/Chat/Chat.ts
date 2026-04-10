import type ChatCauser from "@/enum/modules/chat/ChatCauser"
import type { EmojiReaction } from "../Emoji/EmojiReaction"
import type CompletionStatus from "@/enum/modules/ai/CompletionStatus"
import type { User } from "../User/User"

type Chat = {
  chat_id: number
  user_id: number
  reply_chat_id: number

  causer: ChatCauser
  chatable_id: number
  chatable_type: string

  message: string
  completion_status: CompletionStatus
  created_at: string
  updated_at: string

  emoji_reactions: EmojiReaction[],
  user?: User
}

export type { Chat }
