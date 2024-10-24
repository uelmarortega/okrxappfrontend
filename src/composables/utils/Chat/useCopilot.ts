import CompletionStatus from "@/enum/modules/ai/CompletionStatus"
import ChatCauser from "@/enum/modules/chat/ChatCauser"
import { chatStore } from "@/stores/chat/chat"
import type { Chat } from "@/types/Chat/Chat"

export default function useCopilot() {
  // functions
  function generateAIResponse(chat: Chat) {
    const form = new Form({
      reply_chat_id: chat.chat_id,
      chatable_id: chat.chatable_id,
      chatable_type: chat.chatable_type,
      causer: ChatCauser.AiSystem,
      completion_status: CompletionStatus.InProgress,
    })

    return chatStore().post(form)
  }

  return {
    generateAIResponse,
  }
}
