<template>
  <div>
    <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
      <span class="text-primary font-semibold dark:text-white">{{ retrospectiveUsers.length }}</span> Participants
    </div>
    <MemberListView :members="retrospectiveUsers" moduleType="retrospective" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// stores
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user';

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
const retrospectiveUsers = computed(() => retrospectiveUserStore().entries.filter(i => i.retrospective_id === props.schedule.scheduleable_id))
</script>