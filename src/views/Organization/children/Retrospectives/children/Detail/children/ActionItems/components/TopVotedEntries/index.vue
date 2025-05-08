<template>
  <div class="pb-4 flex flex-col">
    <div class="text-lg mb-3 px-4 dark:text-white">Top Voted Entries</div>

    <div class="grow relative">
      <CustomScrollbar
        ref="customScrollbar"
        autoBorderTop
        autoBorderBottom
        class="!absolute h-full w-full pb-4 px-4 border-gray-300 dark:border-gray-600"
      >
        <Draggable
          class="relative h-full"
          :list="retrospectiveEntries"
          :group="group"
          handleButtonTop="5px"
          :sort="false"
          identifier-field="retrospective_entry_id"
        >
          <template v-slot:body="{ item }">
            <RetrospectiveEntry class="mb-2" :retrospective-entry="item" />
          </template>
        </Draggable>
      </CustomScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { retrospectiveFormatStore } from '@/stores/retrospective/retrospective_format'
import { retrospectiveTabStore } from '@/stores/retrospective/retrospective_tab'
import { retrospectiveEntryStore } from '@/stores/retrospective/retrospective_entry'

// common components
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import RetrospectiveEntry from './components/RetrospectiveEntry/index.vue'
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// computed
const retrospectiveFormat = computed(() =>
  retrospectiveFormatStore().entries.find(
    (i) => i.retrospective_id === props.retrospective.retrospective_id
  )
)
const retrospectiveTabs = computed(() =>
  retrospectiveTabStore().entries.filter(
    (i) => i.retrospective_format_id === retrospectiveFormat.value?.retrospective_format_id
  )
)
const retrospectiveEntries = computed(() =>
  retrospectiveEntryStore()
    .entries.filter(
      (entry) =>
        retrospectiveTabs.value.find(
          (i) => i.retrospective_tab_id === entry.retrospective_tab_id
        ) != null
    )
    .map((entry) => {
      return {
        ...entry,
        votes: emojiReactionStore().entries.filter(
          (i) =>
            i.reactionable_id === entry.retrospective_entry_id &&
            i.reactionable_type === 'retrospective_entry'
        )
      }
    })
    .sort((a, b) => b.votes.length - a.votes.length)
    .filter((i) => i.votes.length > 0)
)
const group = computed(() => ({
  name: 'action_items',
  pull: 'clone',
  put: false
}))
</script>
