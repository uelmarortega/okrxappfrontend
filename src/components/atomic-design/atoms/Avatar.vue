<template>
  <img
    class="rounded-full border"
    :src="value"
    :style="{
      minWidth: `${props.size}px`,
      minHeight: `${props.size}px`,
      fontSize: `${props.size / 2.5}px`
    }"
    alt="Default avatar"
  />
</template>

<script setup>
const props = defineProps({
  value: {
    type: [String],
    default: null
  },
  size: {
    type: [String, Number],
    default: '32'
  }
})
</script>
