<template>
  <div class="p-3 flex gap-3">
    <Participant v-if="leader" :oneOnOneUser="leader" class="bg-gray-300 flex-1 rounded border dark:border-gray-600 dark:bg-black-800/50" />
    <Participant
      role="Member"
      v-if="member"
      :oneOnOneUser="member"
      class="bg-gray-300 flex-1 rounded border dark:border-gray-600 dark:bg-black-800/50"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

// relative components
import Participant from './components/Participant.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// computed
const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const leader = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'leader'))
const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))
</script>
