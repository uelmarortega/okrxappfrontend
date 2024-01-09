<template>
  <div v-if="emojiChatReactions"
    class="flex rounded-full bg-gray-200 p-0.5 items-center align-middle justify-center group flex-row-reverse">
    <span v-for="(custom_emoji, index) in emojiChatReactions" :key="custom_emoji.name">
      <component v-if="index < 3" markRaw :is="useCustomEmojis().getComponent(custom_emoji.name)"
        class="w-4 h-4  p-0.5" />
    </span>
    <span class="text-xs mx-1" v-if="emojiReactorsCount.reactors >= 3 || emojiReactorsCount.uniqueEmojis >= 3">{{
      emojiReactorsCount.reactors }}</span>
    <div
      class="bg-white text-black absolute m-2 p-2 shadow-sm w-48 max-h-20 overflow-y-auto z-30 rounded-md bg-opacity-90 text-sm bottom-3 hidden group-hover:block">
      <p v-for="(custom_emoji) in emojiChatReactions" :key="custom_emoji.name">
        <span v-for="name in custom_emoji.users" :key="name" class="flex">
          <component markRaw :is="useCustomEmojis().getComponent(custom_emoji.name)" class="w-4 h-4  p-0.5 mr-2" />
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
interface EmojiChatReactionCount {
  name: string
  count: number
  users: string[]
}
interface EmojiReactorsCount {
  uniqueEmojis: number,
  reactors: number
}

// composables
import useCustomEmojis from '@/composables/utils/CustomEmoji/useCustomEmojis'

const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  }
})

// Computed
const emojiReactorsCount = computed((): EmojiReactorsCount => {
  const uniqueEmojis = new Set<string>();
  let reactors = 0
  for (const { name, user } of props.chat.emoji_chat_reactions) {
    user.profile?.full_name ?? reactors++
    uniqueEmojis.add(name)
  }
  return { uniqueEmojis: uniqueEmojis.size, reactors }
});


const emojiChatReactions = computed((): EmojiChatReactionCount[] | null => {

  if (!props.chat.emoji_chat_reactions) return null
  const emojiReactions: EmojiChatReactionCount[] = [];
  const uniqueEmojis = new Set<string>();
  const emojiCount: Record<string, number> = {};
  const userEmojiCount: Record<string, string[]> = {};

  for (const { name, user } of props.chat.emoji_chat_reactions) {
    uniqueEmojis.add(name);
    emojiCount[name] = (emojiCount[name] || 0) + 1;

    const username = user.profile?.full_name;
    if (username) {
      userEmojiCount[name] = [...(userEmojiCount[name] || []), username];
    }
  }
  for (const emoji of uniqueEmojis) {
    emojiReactions.push({ name: emoji, count: emojiCount[emoji] || 0, users: userEmojiCount[emoji] || [] });
  }
  emojiReactions.sort((a, b) => b.count - a.count);

  return emojiReactions;
});

</script>