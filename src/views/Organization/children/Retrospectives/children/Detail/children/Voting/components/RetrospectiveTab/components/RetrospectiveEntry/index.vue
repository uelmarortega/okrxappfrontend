<template>
  <div class="bg-white mb-2 p-3 rounded hover:shadow dark:bg-black-800">
    <div class="flex">
      <div class="dark:text-black-400">
        {{ retrospectiveEntry.title }}
      </div>
    </div>
    <div class="flex mt-2">
      <div class="ml-auto">
        <Vote :retrospective-entry="retrospectiveEntry" :isVoteAllocationReached="isVoteAllocationReached" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { RetrospectiveEntry } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveEntry'

// common components
import Vote from './components/Vote.vue'

defineProps({
  retrospectiveEntry: {
    type: Object as PropType<RetrospectiveEntry>,
    required: true
  },
  isVoteAllocationReached: {
    type: Boolean,
  },
})
</script>
