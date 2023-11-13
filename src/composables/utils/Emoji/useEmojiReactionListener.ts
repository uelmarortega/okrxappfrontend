// types
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction'
import type { Channel } from 'laravel-echo'

export default function useEmojiReactionListener() {
  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.emojiReaction.created', (e: { model: any }) => {
        emojiReactionStore().insert(e.model)
      })
      .listen('.emojiReaction.deleted', (e: { model: any }) => {
        emojiReactionStore().remove(e.model)
      })
  }

  return {
    listen,
  }
}
