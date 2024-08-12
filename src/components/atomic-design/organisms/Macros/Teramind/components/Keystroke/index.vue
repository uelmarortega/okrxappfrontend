<template>
  <div>
    <Keystroke :form="form" :activities="activities" />
  </div>
</template>

<script setup lang="ts">
// relative components
import Keystroke from './components/List/index.vue'

defineProps({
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