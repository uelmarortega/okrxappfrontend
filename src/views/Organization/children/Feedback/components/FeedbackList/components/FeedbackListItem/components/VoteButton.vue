<template>
  <div
    class="flex min-w-[64px] shrink-0 flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-2 shadow-sm"
  >
    <button
      type="button"
      :disabled="isBusy"
      class="rounded p-1 transition-all duration-200 focus:outline-none enabled:hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
      :class="hasAuthReacted ? 'text-blue-600' : 'text-gray-400 enabled:hover:text-blue-600'"
      title="Vote"
      @click="vote"
    >
      <Fa
        v-if="isBusy"
        :icon="['fas', 'spinner-third']"
        class="text-xl animate-spin text-blue-500"
      />
      <Fa v-else-if="hasAuthReacted" :icon="['fal', 'chevron-down']" class="text-xl" />
      <Fa v-else :icon="['fal', 'chevron-up']" class="text-xl" />
    </button>
    <span
      class="my-1 text-lg font-bold"
      :class="{
        'text-blue-600': hasAuthReacted,
        'text-gray-700': !hasAuthReacted
      }"
    >{{ props.feedback.emoji_reactions_count || 0 }}</span>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// enums
import CustomEmoji from '@/enum/modules/emoji/CustomEmoji'

// stores
import { authStore } from '@/stores/auth'
import { customEmojiStore } from '@/stores/emoji/custom_emoji'
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction'
import { feedbackStore, type Feedback } from '@/stores/feedback'

const props = defineProps({
  feedback: {
    type: Object as PropType<Feedback>,
    required: true
  }
})

const isBusy = ref(false)

const authEmojiReaction = computed(() =>
  emojiReactionStore().entries.find(
    (i) =>
      i.reactionable_id == props.feedback.feedback_id &&
      i.reactionable_type === 'feedback' &&
      i.user_id == authStore().user?.user_id
  )
)
const hasAuthReacted = computed(() => authEmojiReaction.value != null)

async function vote() {
  if (isBusy.value) return

  isBusy.value = true
  try {
    const reaction = emojiReactionStore().entries.find(
      (i) => i.reactionable_id == props.feedback.feedback_id && i.reactionable_type === 'feedback'
    )

    if (reaction) {
      feedbackStore().insert({
        feedback_id: props.feedback.feedback_id,
        emoji_reactions_count: (props.feedback.emoji_reactions_count || 0) - 1
      })
      await emojiReactionStore().delete(reaction.emoji_reaction_id)
    } else {
      feedbackStore().insert({
        feedback_id: props.feedback.feedback_id,
        emoji_reactions_count: (props.feedback.emoji_reactions_count || 0) + 1
      })

      const form = new Form({
        reactionable_id: props.feedback.feedback_id,
        reactionable_type: 'feedback',
        user_id: authStore().user_id,
        custom_emoji_id: customEmojiStore().entries.find((i) => i.name == CustomEmoji.ThumbsUp)
          ?.custom_emoji_id
      })

      await emojiReactionStore().post(form)
    }
  } catch (error) {
    console.error('Vote failed:', error)
  } finally {
    isBusy.value = false
  }
}
</script>
