<template>
  <div>
    <Applications :memberProfile="memberProfile" :form="form" :activities="activities" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { Profile } from '@/types/Profile/Profile'

// relative components
import Applications from './components/List/index.vue'

defineProps({
  memberProfile: {
    type: Object as PropType<Profile>,
    default: null,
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