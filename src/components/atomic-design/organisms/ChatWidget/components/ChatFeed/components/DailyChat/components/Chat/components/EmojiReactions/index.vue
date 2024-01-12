<template>
  <div v-if="emojiReactionCount"
    class="flex rounded-full bg-gray-200 p-0.5 items-center align-middle justify-center group flex-row-reverse">
    <span v-for="(emoji, index) in emojiReactionCount" :key="emoji.custom_emoji_id">
      <template v-if="index < 3">
        <!-- @vue-ignore -->
        <component markRaw :is="useCustomEmojis().getComponentById(emoji.custom_emoji_id)" class="w-4 h-4  p-0.5" />
      </template>
    </span>
    <span class="text-xs mx-1" v-if="reactorsCount >= 3 || uniqueEmojisCount >= 3">{{ reactorsCount }}</span>
    <div
      class="bg-white text-black absolute m-2 p-2 shadow-sm w-48 max-h-20 overflow-y-auto z-30 rounded-md bg-opacity-90 text-sm bottom-3 hidden group-hover:block">
      <p v-for="emoji in emojiReactionCount" :key="emoji.custom_emoji_id">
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
import { type PropType, ref, onMounted } from 'vue'

// types
import type { Chat } from '@/types/Chat/Chat'
interface EmojiReactionCount {
  custom_emoji_id: number
  count: number
  users: string[]
}

// composables
import useCustomEmojis from '@/composables/utils/CustomEmoji/useCustomEmojis'
const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  }
})

// references
const uniqueEmojisCount = ref<number>(0)
const reactorsCount = ref<number>(0)
const emojiReactionCount = ref<EmojiReactionCount[]>([])


onMounted(() => {
  setEmojiChatReactions()
})

// methods
function setEmojiChatReactions() {
  const emojiReactions: EmojiReactionCount[] = [];
  const uniqueEmojis = new Set<number>();
  const emojiCount: Record<string, number> = {};
  const userEmojiCount: Record<string, string[]> = {};

  for (const emojiReaction of props.chat.emoji_reactions) {
    const custom_emoji_id = emojiReaction.custom_emoji_id
    const username = emojiReaction.user.profile?.full_name

    uniqueEmojis.add(custom_emoji_id);
    emojiCount[custom_emoji_id] = (emojiCount[custom_emoji_id] || 0) + 1;

    if (username) {
      userEmojiCount[custom_emoji_id] = [...(userEmojiCount[custom_emoji_id] || []), username];
      reactorsCount.value += 1
    }
  }

  for (const emoji of uniqueEmojis) {
    emojiReactions.push({
      custom_emoji_id: emoji,
      count: emojiCount[emoji] || 0,
      users: userEmojiCount[emoji] || []
    });
  }

  emojiReactions.sort((a, b) => b.count - a.count);
  emojiReactionCount.value = emojiReactions
  uniqueEmojisCount.value = uniqueEmojis.size
}
</script>