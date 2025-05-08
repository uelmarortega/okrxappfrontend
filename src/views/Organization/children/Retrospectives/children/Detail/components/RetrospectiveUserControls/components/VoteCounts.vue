<template>
  <div class="flex">
    <div class="border rounded p-1 px-3 mr-3 dark:text-black-400 dark:border-gray-600">
      <span class="font-semibold text-lg dark:text-white">{{ authVotes.length }}</span> /
      <span class="text-gray-500 font-semibold text-lg"> {{ allocatedVotesPerParticipant }} </span>
      Votes
    </div>
    <Dropdown dontCloseOnContentClick align="right" width="[300px]">
      <template #trigger>
        <div class="border rounded p-1 px-3 cursor-pointer dark:text-black-400 dark:border-gray-600">
          <span class="font-semibold text-lg dark:text-white">{{ teamVotes.length }}</span> /
          <span class="text-gray-500 font-semibold text-lg"> {{ totalAllocatedVotes }} </span>
          Total Team Votes

          <Fa class="ml-3" :icon="['fal', 'cog']" />
        </div>
      </template>

      <template #content="{ close }">
        <div class="w-[300px] p-3">
          <div class="mb-3 flex dark:text-black-400">
            <div class="dark:text-white">Vote Count</div>
            <div class="ml-auto">
              <button @click.stop="close" class="dark:hover:text-white">
                <Fa :icon="['fal', 'close']" />
              </button>
            </div>
          </div>

          <div class="mb-3 dark:text-black-400">
            <label> Number of votes per member </label>
            <FormInput
              :form="form"
              field="allocated_votes_count_per_member"
              type="number"
              inputClass="text-center"
            />
          </div>

          <Button
            @click.stop="apply(close)"
            size="sm"
            class="block w-full"
          >
            Apply
          </Button>
        </div>
      </template>
    </Dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'

// stores
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction'
import { retrospectiveEntryStore } from '@/stores/retrospective/retrospective_entry'
import { retrospectiveFormatStore } from '@/stores/retrospective/retrospective_format'
import { retrospectiveTabStore } from '@/stores/retrospective/retrospective_tab'
import { authStore } from '@/stores/auth'
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  retrospectiveUsers: {
    type: Array as PropType<RetrospectiveUser[]>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    allocated_votes_count_per_member: null
  })
)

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
  retrospectiveEntryStore().entries.filter(
    (i) =>
      retrospectiveTabs.value.find((j) => j.retrospective_tab_id === i.retrospective_tab_id) != null
  )
)
const teamVotes = computed(() =>
  emojiReactionStore().entries.filter(
    (emoji_reaction) =>
      emoji_reaction.reactionable_type === 'retrospective_entry' &&
      retrospectiveEntries.value.find(
        (i) => i.retrospective_entry_id === emoji_reaction.reactionable_id
      ) != null
  )
)
const authVotes = computed(() =>
  teamVotes.value.filter((i) => i.user_id === authStore().user?.user_id)
)
const allocatedVotesPerParticipant = computed(
  () => props.retrospective.allocated_votes_count_per_member
)
const totalAllocatedVotes = computed(
  () => allocatedVotesPerParticipant.value * props.retrospectiveUsers.length
)

// methods
function submit() {
  retrospectiveStore().patch(props.retrospective.retrospective_id, form.value, null, true)
}
function apply(close: () => void) {
  submit()
  close()
}

watch(
  () => allocatedVotesPerParticipant.value,
  () => {
    form.value.allocated_votes_count_per_member = allocatedVotesPerParticipant.value
  },
  { immediate: true }
)
</script>
