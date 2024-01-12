<template>
  <div class="select-none">
    <Dropdown text="Top" placement="top" class="w-4/5 z-auto">
      <template #trigger>
        <span class="cursor-pointer options">
          <Fa :icon="['fass', 'face-smile']" class="text-grey-600 cursor-pointer float-right hover:text-gray-400" />
        </span>
      </template>

      <div
        :class="{ '-translate-x-full': sanitizedMessage.length > 25, '-translate-x-1/2': sanitizedMessage.length <= 25 }"
        class="flex flex-wrap rounded-lg w-56 justify-center items-center absolute bg-white m-1 mt-4 shadow outline-1 bottom-0">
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
  }
})

const customEmojis = computed(() =>
  [...customEmojiStore().entries].sort((a, b) => a.order - b.order)
)

// computed
const sanitizedMessage = computed(() => {
  return removeHtmlTags(props.chat.message);
});


// state
const form = ref<Form>(
  new Form({
    user_id: null,
    custom_emoji_id: null,
    reactionable_id: null,
    reactionable_type: "chats",
  })
)

// functions
function sendReaction(customEmoji: CustomEmoji) {
  form.value.custom_emoji_id = customEmoji.custom_emoji_id
  form.value.reactionable_id = props.chat?.chat_id
  form.value.user_id = authStore().user_id

  const reaction = props.chat.emoji_reactions.find(reaction =>
    form.value.chat_id === reaction.reactionable_id
    && form.value.user_id === reaction.user_id
    && form.value.reactionable_type === "chats"
  )
  if (!reaction) {
    emojiReactionStore().post(form.value)
  } else if (reaction.custom_emoji_id === customEmoji.custom_emoji_id) {
    emojiReactionStore().delete(form.value.emoji_reaction_id)
  } else {
    emojiReactionStore().patch(form.value.emoji_reaction_id, form.value)
  }
}


function removeHtmlTags(inputString: string): string {
  var doc = new DOMParser().parseFromString(inputString, 'text/html');
  return doc.body.textContent || '';
}
</script>