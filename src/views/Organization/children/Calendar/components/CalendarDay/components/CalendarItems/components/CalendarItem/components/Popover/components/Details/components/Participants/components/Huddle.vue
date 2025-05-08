<template>
  <div>
    <!-- huddle users -->
    <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
      <span class="text-primary font-semibold dark:text-white">{{ huddleUsers.length }}</span> Participants
    </div>
    <MemberListView :members="huddleUsers" moduleType="huddle" />

    <!-- huddle observers -->
    <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
      <span class="text-primary font-semibold dark:text-white">{{ huddleObservers.length }}</span> Observers
    </div>
    <MemberListView :members="huddleObservers" moduleType="huddle" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// stores
import { huddleUserStore } from '@/stores/huddle/huddle_user';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// relative components
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  }
})

// computed
const huddleUsers = computed(() => huddleUserStore().entries.filter(i => i.huddle_id === props.schedule.scheduleable_id && i.role != 'observer'))
const huddleObservers = computed(() => huddleUserStore().entries.filter(i => i.huddle_id === props.schedule.scheduleable_id && i.role === 'observer'))
</script>