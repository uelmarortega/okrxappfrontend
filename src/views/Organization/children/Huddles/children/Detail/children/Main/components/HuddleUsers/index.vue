<template>
  <div>
    <Members :readonly="!hasWriteAccess" class="mb-7" :huddle-users="huddleUsers" :huddle="huddle" />
    <Observers :readonly="!hasWriteAccess" :huddle-users="huddleUsers" :huddle="huddle" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'

// relative components
import Members from './components/Members.vue'
import Observers from './components/Observers.vue'
import type { Huddle } from '@/types/Huddle/Huddle'
import useHuddle from '@/composables/utils/Huddle/useHuddle'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// computed
const huddleUsers = computed(() =>
  huddleUserStore().entries.filter((i: any) => i.huddle_id == props.huddle.huddle_id).sort((a: any, b: any) => a.order - b.order)
)
const hasWriteAccess = computed(() => useHuddle().checkIfAuthCanEditHuddle(props.huddle))
</script>
