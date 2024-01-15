<template>
  <div
    class="bg-white mb-2 p-3 rounded hover:shadow"
    :class="[{ 'opacity-50 !bg-gray-300': retrospectiveActionItem }, { 'handle cursor-grab active:cursor-grabbing': !retrospectiveActionItem } ]"
  >
    <div class="flex">
      <div>
        {{ retrospectiveEntry.title }}
      </div>
    </div>
    <div class="flex mt-2">
      <div v-if="user" class="flex mt-3 items-center">
        <div>
          <UserAvatar :user="user" />
        </div>
        <div class="ml-3">
          <div>{{ user.profile?.full_name }}</div>
        </div>
      </div>
      <div class="ml-auto">
        <Votes :retrospective-entry="retrospectiveEntry" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { RetrospectiveEntry } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveEntry'

// stores
import { userStore } from '@/stores/user'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
import Votes from './components/Votes.vue'
import { retrospectiveActionItemStore } from '@/stores/retrospective/retrospective_action_item'

const props = defineProps({
  retrospectiveEntry: {
    type: Object as PropType<RetrospectiveEntry>,
    required: true
  }
})

// computed
const user = computed(() =>
  userStore().entries.find((i) => i.user_id === props.retrospectiveEntry.user_id)
)
const retrospectiveActionItem = computed(() =>
  retrospectiveActionItemStore().entries.find(
    (i) => i.retrospective_entry_id === props.retrospectiveEntry.retrospective_entry_id
  )
)
</script>
