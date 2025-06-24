<template>
  <router-link :to="{ 
    name: redirectRouteName, 
    params: { retrospective_id: retrospective.retrospective_id },
    ...(trashed ? { query: { trashed: `${trashed}` } } : {})
  }">
    <slot></slot>
  </router-link>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import { scheduleStore } from '@/stores/schedule/schedule';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  trashed: {
    type: Boolean as PropType<boolean | null>,
    default: null
  }
})

// computed
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_id == props.retrospective.retrospective_id && i.scheduleable_type == 'retrospective'))
const redirectRouteName = computed(() => {
  if (schedule.value?.is_recurring) {
    return 'retrospective.overview'
  }

  return 'retrospective'
})
</script>