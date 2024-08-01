<template>
  <div>
    <Keystroke :oneOnOne="oneOnOne" :form="form" :activities="activities" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// relative components
import Keystroke from './components/List/index.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  activities: {
    type: Object,
    required: true
  }
})
</script>