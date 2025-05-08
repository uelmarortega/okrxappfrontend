<template>
  <img ref="img" class="rounded-full border max-w-none dark:border-gray-600" :src="value" :style="{
    width: `${props.size}px`,
    height: `${props.size}px`,
    fontSize: `${props.size / 2.5}px`
  }" alt="Default avatar" />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps({
  value: {
    type: [String],
    default: null
  },
  size: {
    type: [Number],
    default: 32
  },
  placeholder: {
    type: String,
    default: '/images/avatar/avatar.svg'
  },
})

const emits = defineEmits(['imageLoaded'])

// state
const isImageLoaded = ref(false)
const img = ref<HTMLImageElement | null>()

// methods
function loadImage() {
  var image = new Image

  image.onload = () => {
    emits('imageLoaded')
    isImageLoaded.value = true
  }

  image.onerror = () => {
    if (img.value) {
      img.value.src = props.placeholder
    }
  }

  image.src = props.value
}

watch(() => props.value, () => {
  loadImage()
}, { immediate: true })
</script>
