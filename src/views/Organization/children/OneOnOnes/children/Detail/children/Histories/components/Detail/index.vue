<template>
  <div>
    <Participants :oneOnOne="oneOnOne" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// relative components
import Participants from './components/Participants/index.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})
</script>