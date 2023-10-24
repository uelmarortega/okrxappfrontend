<template></template>

<script setup lang="ts">

const props = defineProps({
  rowHeight: {
    type: Number,
    default: 100
  },
  rowWidth: {
    type: Number,
    default: 100
  },
  filter: {
    type: Object,
    required: true
  },
  date: {
    type: Date,
    required: false
  }
})


</script>