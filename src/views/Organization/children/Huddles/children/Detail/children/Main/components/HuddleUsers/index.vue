<template>
  <div>
    <Members :isMinimized="isMinimized" :readonly="!hasWriteAccess" class="mb-7" :huddle-users="huddleUsers" :huddle="huddle" />
    <Observers class="border-t pt-2 dark:border-t-gray-600" :isMinimized="isMinimized" :readonly="!hasWriteAccess" :huddle-users="huddleUsers" :huddle="huddle" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// composables
import useHuddle from '@/composables/utils/Huddle/useHuddle'

// custom types
import type { Huddle } from '@/types/Huddle/Huddle'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'

// relative components
import Members from './components/Members.vue'
import Observers from './components/Observers.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  isMinimized: {
    type: Boolean
  },
})

// computed
const huddleUsers = computed(() =>
  huddleUserStore().entries.filter((i: any) => i.huddle_id == props.huddle.huddle_id).sort((a: any, b: any) => a.order - b.order)
)
const hasWriteAccess = computed(() => useHuddle().checkIfAuthCanEdit(props.huddle))
</script>
