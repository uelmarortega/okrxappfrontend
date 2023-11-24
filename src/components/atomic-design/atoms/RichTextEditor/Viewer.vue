<template>
  <div class="tiptap ProseMirror" v-html="modelValue"></div>
</template>

<script setup lang="ts">
defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Start typing or adding content...'
  }
})
</script>