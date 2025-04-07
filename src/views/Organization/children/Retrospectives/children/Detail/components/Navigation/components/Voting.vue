<template>
  <div @click="navigate" class="cursor-pointer flex items-center font-semibold text-gray-600 dark:text-black-400">
    <div class="px-6 flex grow items-center">
      <div
        :class="isActive ? 'border-primary text-primary dark:border-white dark:text-white' : isDone ? 'bg-primary text-white' : ''"
        class="border rounded-full h-[30px] w-[30px] relative mr-3"
      >
        <div class="absolute-center">
          <span v-if="!isDone">3</span>
          <span v-else>
            <Fa :icon="['fas', 'check']" />
          </span>
        </div>
      </div>
      <div :class="isActive || isDone ? 'text-primary dark:text-white' : ''">Voting</div>
      <div class="ml-auto" v-if="isActive || isDone">
        <span> {{ teamVotes.length }} of {{ totalAllocatedVotes }} </span>
        <span class="text-gray-500"> registered votes </span>
      </div>
    </div>
    <div>
      <img src="@/assets/images/shapes/arrow-right.svg" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { Session } from '@/types/Session/Session'
import { sessionStore } from '@/stores/session/session'
import { retrospectiveFormatStore } from '@/stores/retrospective/retrospective_format'
import { retrospectiveTabStore } from '@/stores/retrospective/retrospective_tab'
import { retrospectiveEntryStore } from '@/stores/retrospective/retrospective_entry'
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

const props = defineProps({
  index: {
    type: Number,
    required: true
  },
  currentStepIndex: {
    type: Number,
    required: true
  },
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// computed
const isActive = computed(() => props.index == props.currentStepIndex)
const isDone = computed(() => props.index < props.currentStepIndex)
const retrospectiveUsers = computed(() =>
  retrospectiveUserStore().entries.filter(
    (i) => i.retrospective_id === props.retrospective.retrospective_id
  )
)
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
const allocatedVotesPerParticipant = computed(
  () => props.retrospective.allocated_votes_count_per_member
)
const totalAllocatedVotes = computed(
  () => allocatedVotesPerParticipant.value * retrospectiveUsers.value.length
)

// methods
function navigate() {
  if (props.session.status === SessionStatus.InProgress && !sessionAttendanceStore().authSessionAttendance?.meta?.is_in_control_view) {
    if (useRetrospective().checkIfAuthCanStartSession(props.retrospective.retrospective_id)) {
      sessionStore().setMeta({
        current_page: 'retrospective.voting'
      })
    }
  } else {
    sessionStore().setMeta({
      current_page: 'retrospective.voting'
    })
  }
}
</script>
