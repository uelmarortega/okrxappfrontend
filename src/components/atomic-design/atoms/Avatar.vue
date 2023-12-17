<template>
  <img class="rounded-full border" :src="value" :style="{
    minWidth: `${props.size}px`,
    minHeight: `${props.size}px`,
    fontSize: `${props.size / 2.5}px`
  }" alt="Default avatar" />
</template>

<script setup lang="ts">
import { watch } from 'vue';

const props = defineProps({
  value: {
    type: [String],
    default: null
  },
  size: {
    type: [Number],
    default: 32
  }
})

const emits = defineEmits(['imageLoaded'])

// methods
function loadImage() {
  if (props.value) {
    var image = new Image

    image.onload = () => {
      emits('imageLoaded')
    }

    image.src = props.value
  }
}

watch(() => props.value, () => {
  loadImage()
}, { immediate: true })
</script>
