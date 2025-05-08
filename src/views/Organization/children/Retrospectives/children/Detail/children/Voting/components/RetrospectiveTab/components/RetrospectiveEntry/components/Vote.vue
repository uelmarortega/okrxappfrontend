<template>
  <button
    @click="submit"
    :disabled="form.busy"
    class="py-2 px-3 border rounded dark:border-gray-600"
    :class="(emojiReaction ? 'text-primary dark:text-white' : (isVoteAllocationReached ? 'text-gray-300 dark:text-gray-800 dark:border-gray-800' : 'text-gray-500 dark:text-gray-700 dark:border-gray-700'))"
  >
    <Fa :icon="['fas', 'thumbs-up']" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { RetrospectiveEntry } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveEntry'
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction'
import { authStore } from '@/stores/auth'
import { customEmojiStore } from '@/stores/emoji/custom_emoji'
import CustomEmoji from '@/enum/modules/emoji/CustomEmoji'

const props = defineProps({
  retrospectiveEntry: {
    type: Object as PropType<RetrospectiveEntry>,
    required: true
  },
  isVoteAllocationReached: {
    type: Boolean,
  },
})

// state
const form = ref<Form>(
  new Form({
    reactionable_id: null,
    reactionable_type: null,
    user_id: null,
    custom_emoji_id: null
  })
)

// computed
const customEmoji = computed(() =>
  customEmojiStore().entries.find((i) => i.name === CustomEmoji.ThumbsUp)
)
const emojiReaction = computed(() =>
  emojiReactionStore().entries.find(
    (i) =>
      i.reactionable_id === props.retrospectiveEntry.retrospective_entry_id &&
      i.reactionable_type === 'retrospective_entry' &&
      i.user_id === authStore().user?.user_id
  )
)

// methods
function submit() {
  if (emojiReaction.value) {
    emojiReactionStore().delete(emojiReaction.value.emoji_reaction_id)
  } else if(!props.isVoteAllocationReached) {
    form.value.reactionable_id = props.retrospectiveEntry.retrospective_entry_id
    form.value.reactionable_type = 'retrospective_entry'
    form.value.user_id = authStore().user?.user_id
    form.value.custom_emoji_id = customEmoji.value?.custom_emoji_id

    emojiReactionStore().post(form.value)
  }
}
</script>
