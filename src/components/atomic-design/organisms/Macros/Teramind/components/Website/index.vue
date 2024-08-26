<template>
  <div>
    <Websites :form="form" :activities="activities" />
  </div>
</template>

<script setup lang="ts">
// relative components
import Websites from './components/List/index.vue'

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