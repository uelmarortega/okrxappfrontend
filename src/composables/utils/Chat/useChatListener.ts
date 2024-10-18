// npm dependencies
import { ref } from 'vue'

// enums
import Model from '@/enum/modules/Model'

// types
import type { Chat } from '@/types/Chat/Chat'

// stores
import { authStore } from '@/stores/auth'
import { huddleStore } from '@/stores/huddle/huddle'
import CompletionStatus from '@/enum/modules/ai/CompletionStatus'

interface Completion {
  chatId: number
  events: { event_index: number, content: string }[]
}

export default function useChatListener(crud: any) {
  const newChat = ref<Chat>()
  let completions: Completion[] = []

  /**
   * Listen to Broadcast Channel
   */
  const listen = (chatable_id: number, chatable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.chats.${chatable_id}.${chatable_type}`

    crud.listen(channel_name).then((channel: any) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.chat.created', (e: { model: any }) => {
            crud.insert(e.model)
            newChat.value = e.model
            soundNotification(chatable_id, chatable_type)
            incrementUnreadChatsCount(chatable_id, chatable_type)
          })
          .listen('.chat.updated', (e: { model: any }) => {
            crud.insert(e.model)

            const chat = crud.entries.value.find((i: any) => i.chat_id == e.model.chat_id)
            if (chat.completion_status == CompletionStatus.Completed) {
              completions = completions.filter((i) => i.chatId != e.model.chat_id)
            }
          })
          .listen('.chat.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
          .listen('.messageCompletionStreamEvent', (e: any) => {
            addCompletion(e.chatId, e.content, e.eventIndex)
          })
      }
    })
  }

  function addCompletion(chat_id: number, content: string, event_index: number) {
    let completion = completions.find((i) => i.chatId == chat_id)

    if (completion) {
      completion.events.push({ event_index, content })
      completion.events.sort((a, b) => a.event_index - b.event_index)
    } else {
      completion = {
        chatId: chat_id,
        events: [ { event_index, content } ]
      }
      
      completions.push(completion)
    }

    const chat = crud.entries.value.find((i: any) => i.chat_id == chat_id)
    if (chat.completion_status == CompletionStatus.InProgress) {
      crud.insert({
        ...chat,
        chat_id,
        message: completion.events.map((i, index) => i.event_index == index ? i.content : '').join(''),
      })
    }
  }

  function soundNotification(chatable_id: number, chatable_type: string) {
    if (document.querySelector(`.${chatable_type}-${chatable_id}-chat-indicator`)) {
      const audio = document.createElement('audio')
      audio.src = '/audio/chat-notify.mp3'
      audio.autoplay = true
      audio.volume = 0.03
    }
  }

  function incrementUnreadChatsCount(chatable_id: number, chatable_type: string) {
    switch (chatable_type) {
      case Model.Huddle:
        {
          const huddle = huddleStore().entries.find((i) => i.huddle_id == chatable_id)
          if (huddle) {
            huddle.unread_chats_count = (huddle.unread_chats_count ?? 0) + 1
          }
        }
        break
      // case Model.Okrx:
      //   {
      //     const okrx = okrxStore().entries.find(i => i.okrx_id == chatable_id)
      //     if (okrx) {
      //       okrx.unread_chats_count++
      //     }
      //   }
      //   break
    }
  }

  return {
    newChat,
    listen
  }
}
