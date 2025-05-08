<template>
  <div class="select-none">
    <Dropdown text="Top" :placement="isFirstChat ? 'bottom' : 'top'" class="w-4/5 z-auto">
      <template #trigger>
        <span class="cursor-pointer">
          <Fa :icon="['fas', 'face-smile']" class="text-grey-600 cursor-pointer float-right text-gray-400 hover:text-gray-500" />
        </span>
      </template>

      <div
        :class="{ '-translate-x-full': sanitizedMessage.length > 25 && !isLeftAlign, '-translate-x-1/2': sanitizedMessage.length <= 25, 'bottom-0': !isFirstChat  }"
        class="flex flex-wrap rounded-lg w-56 justify-center items-center absolute bg-white m-1 mt-4 shadow outline-1 dark:!bg-black-600">
        <div v-for="emoji in customEmojis" :key="emoji.name" class="m-2 cursor-pointer" @click="sendReaction(emoji)">

          <!-- @vue-ignore -->
          <component markRaw :is="useCustomEmojis().getComponent(emoji.name)" />

        </div>
      </div>

    </Dropdown>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, ref, computed } from 'vue'
import { Dropdown } from 'flowbite-vue'

// types
import type { Chat } from '@/types/Chat/Chat'
import type { CustomEmoji } from '@/types/Emoji/CustomEmoji'

// store
import { authStore } from '@/stores/auth'
import { customEmojiStore } from '@/stores/emoji/custom_emoji'
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction'

// composables
import useCustomEmojis from '@/composables/utils/CustomEmoji/useCustomEmojis'

const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  },
  isLeftAlign: {
    type: Boolean,
    default: false
  },
  isFirstChat: {
    type: Boolean,
    default: false
  }
})

const customEmojis = computed(() =>
  [...customEmojiStore().entries].sort((a, b) => a.order - b.order)
)

// computed
const sanitizedMessage = computed(() => {
  return removeHtmlTags(props.chat.message);
});
const emojiReactions = computed(() => emojiReactionStore().entries.filter(i => i.reactionable_id === props.chat.chat_id && i.reactionable_type === 'chat'))


// state
const form = ref<Form>(
  new Form({
    user_id: null,
    custom_emoji_id: null,
    reactionable_id: null,
    reactionable_type: "chat",
  })
)

// functions
function sendReaction(customEmoji: CustomEmoji) {
  form.value.custom_emoji_id = customEmoji.custom_emoji_id
  form.value.reactionable_id = props.chat?.chat_id
  form.value.user_id = authStore().user_id

  const reaction = emojiReactions.value.find(reaction => reaction.user_id === authStore().user_id && reaction.custom_emoji_id === customEmoji.custom_emoji_id )
  if (!reaction) {
    emojiReactionStore().post(form.value)
  } else {
    emojiReactionStore().delete(reaction.emoji_reaction_id)
  }
}


function removeHtmlTags(inputString: string): string {
  var doc = new DOMParser().parseFromString(inputString, 'text/html');
  return doc.body.textContent || '';
}
</script>