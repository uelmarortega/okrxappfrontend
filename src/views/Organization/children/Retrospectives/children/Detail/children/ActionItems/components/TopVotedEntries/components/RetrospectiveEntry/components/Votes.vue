<template>
  <PopoverVoters :referenceProps="{ class: 'grow flex-col flex' }" :retrospectiveEntry="retrospectiveEntry">
    <div class="cursor-pointer py-2 px-3 border rounded dark:border-gray-600" :class="emojiReaction ? 'text-primary dark:text-white' : 'text-gray-500 dark:text-black-400'"
      v-tippy="'View Voters'">
      <Fa :icon="['fas', 'thumbs-up']" class="mr-3" />
      {{ emojiReactions.length }}
    </div>
  </PopoverVoters>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { RetrospectiveEntry } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveEntry'
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction'
import { authStore } from '@/stores/auth'

// relative components
import PopoverVoters from './PopoverVoters.vue'

const props = defineProps({
  retrospectiveEntry: {
    type: Object as PropType<RetrospectiveEntry>,
    required: true
  }
})

// computed
const emojiReaction = computed(() =>
  emojiReactions.value.find((i) => i.user_id === authStore().user?.user_id)
)
const emojiReactions = computed(() => {
  return emojiReactionStore().entries.filter(
    (i) =>
      i.reactionable_id === props.retrospectiveEntry.retrospective_entry_id &&
      i.reactionable_type === 'retrospective_entry'
  )
})
</script>
