<template>
  <div class="rounded bg-white grid grid-cols-4 border">
    <Introduction :index="0" :currentStepIndex="currentStepIndex" :retrospective="retrospective"/>
    <RetroEntries :index="1" :currentStepIndex="currentStepIndex" :retrospective="retrospective"/>
    <Voting :index="2" :currentStepIndex="currentStepIndex" :retrospective="retrospective"/>
    <ActionItems :index="3" :currentStepIndex="currentStepIndex" :retrospective="retrospective"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

// relative components
import Introduction from './components/Introduction.vue'
import RetroEntries from './components/RetroEntries.vue'
import Voting from './components/Voting.vue'
import ActionItems from './components/ActionItems.vue'
import { useRoute } from 'vue-router';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// state
const route = useRoute()

const currentStepIndex = computed(() => {
  switch (route.name) {
    case 'retrospective.introduction':
      return 0
    case 'retrospective.entries':
      return 1
    case 'retrospective.voting':
      return 2
    case 'retrospective.action_items':
      return 3
    default: 
      return 0
  }
})
</script>