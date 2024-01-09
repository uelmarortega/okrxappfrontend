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
        <div v-for="(emoji, index) in useCustomEmojis().getCustomEmojiComponents()" :key="index"
          class="m-2 cursor-pointer" @click="emojiReact(emoji.name)">
          <component markRaw :is="emoji.component" class="w-5" />
        </div>
      </div>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, ref, computed, watch } from 'vue'
import { Dropdown } from 'flowbite-vue'

// types
import type { Chat } from '@/types/Chat/Chat'

// store
import { emojiChatReactionStore } from '@/stores/emoji/emoji_chat_reaction'

import { authStore } from '@/stores/auth'

// composables
import useCustomEmojis from '@/composables/utils/CustomEmoji/useCustomEmojis'

const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  }
})

// computed
const sanitizedMessage = computed(() => {
  return removeHtmlTags(props.chat.message);
});


// state
const form = ref<Form>(
  new Form({
    chat_id: null,
    user_id: null,
    name: null
  })
)

watch(
  () => props.chat.emoji_chat_reactions,
  () => {
    form.value.chat_id = props.chat.chat_id
    form.value.user_id = authStore().user_id
  }
)

// functions
function emojiReact(name: string) {
  form.value.name = name;
  form.value.eager_loads = ['chat'];
  const reaction = props.chat.emoji_chat_reactions.find(reaction =>
    form.value.chat_id === reaction.chat_id && form.value.user_id === reaction.user_id
  );
  const reactionStore = emojiChatReactionStore();
  if (!reaction) {
    reactionStore.post(form.value);
  } else {
    const { emoji_chat_reaction_id } = reaction;
    if (reaction.name === name) {
      reactionStore.delete(emoji_chat_reaction_id);
    } else {
      reactionStore.patch(emoji_chat_reaction_id, form.value);
    }
  }
}

function removeHtmlTags(inputString: string): string {
  var doc = new DOMParser().parseFromString(inputString, 'text/html');
  return doc.body.textContent || '';
}
</script>