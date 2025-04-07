<template>
  <div v-if="emojiReactionCount.emojiReactionCount"
    class="flex rounded-full bg-gray-200 p-0.5 items-center align-middle justify-center group flex-row-reverse dark:bg-black-600 dark:text-white">
    <span v-for="(emoji, index) in emojiReactionCount.emojiReactionCount" :key="emoji.custom_emoji_id">
      <template v-if="index < 3">
        <!-- @vue-ignore -->
        <component markRaw :is="useCustomEmojis().getComponentById(emoji.custom_emoji_id)" class="w-4 h-4  p-0.5" />
      </template>
    </span>
    <span class="text-xs mx-1" v-if="emojiReactionCount.reactorsCount >= 3 || emojiReactionCount.uniqueEmojisCount >= 3">{{ emojiReactionCount.reactorsCount }}</span>
    <div
      class="bg-white text-black absolute m-2 p-2 shadow-sm w-48 max-h-20 overflow-y-auto z-[1000] rounded-md bg-opacity-90 text-sm bottom-3 hidden group-hover:block dark:bg-black-600">
      <p v-for="emoji in emojiReactionCount.emojiReactionCount" :key="emoji.custom_emoji_id">
        <span v-for="name in emoji.users" :key="name" class="flex">
          <!-- @vue-ignore -->
          <component markRaw :is="useCustomEmojis().getComponentById(emoji.custom_emoji_id)"
            class="w-4 h-4  p-0.5 mr-2" />
          {{ name }}
        </span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

// types
import type { Chat } from '@/types/Chat/Chat'
interface EmojiReactionCount {
  custom_emoji_id: number
  count: number
  users: string[]
}

// composables
import useCustomEmojis from '@/composables/utils/CustomEmoji/useCustomEmojis'
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction';
import { userStore } from '@/stores/user';
const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  }
})

// computed
const emojiReactions = computed(() => emojiReactionStore().entries.filter(i => i.reactionable_id === props.chat.chat_id && i.reactionable_type === 'chat'))
const emojiReactionCount = computed<{ emojiReactionCount: EmojiReactionCount[], uniqueEmojisCount: number, reactorsCount: number}>(() => {
  const emojiReactionCounts: EmojiReactionCount[] = [];
  const uniqueEmojis = new Set<number>();
  const emojiCount: Record<string, number> = {};
  const userEmojiCount: Record<string, string[]> = {};
  let reactorsCount = 0

  for (const emojiReaction of emojiReactions.value) {
    const custom_emoji_id = emojiReaction.custom_emoji_id
    const username = userStore().entries.find(i => i.user_id === emojiReaction.user_id)?.profile?.full_name

    uniqueEmojis.add(custom_emoji_id);
    emojiCount[custom_emoji_id] = (emojiCount[custom_emoji_id] || 0) + 1;

    if (username) {
      userEmojiCount[custom_emoji_id] = [...(userEmojiCount[custom_emoji_id] || []), username];
      reactorsCount += 1
    }
  }

  for (const emoji of uniqueEmojis) {
    emojiReactionCounts.push({
      custom_emoji_id: emoji,
      count: emojiCount[emoji] || 0,
      users: userEmojiCount[emoji] || []
    });
  }

  emojiReactionCounts.sort((a, b) => b.count - a.count);

  return {
    emojiReactionCount: emojiReactionCounts,
    uniqueEmojisCount: uniqueEmojis.size,
    reactorsCount
  }
})
</script>