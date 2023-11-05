<template>
  <div>
    <Members class="mb-7" :huddle-users="huddleUsers" :huddle="huddle" />
    <Observers :huddle-users="huddleUsers" :huddle="huddle" />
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

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// computed
const huddleUsers = computed(() =>
  huddleUserStore().entries.filter((i: any) => i.huddle_id == props.huddle.huddle_id)
)
</script>
