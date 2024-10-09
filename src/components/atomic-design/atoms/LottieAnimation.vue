<template>
  <div ref="lottieContainer" class="lottie-container w-[30rem]" :class="customClass"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import lottie from 'lottie-web'
import type { AnimationItem } from 'lottie-web'

// Define props
const props = defineProps({
  path: {
    type: String,
    required: true,
  },
  loop: {
    type: Boolean,
    default: true,
  },
  autoplay: {
    type: Boolean,
    default: true,
  },
  customClass: {
    type: String
  }
})

// Reference for the container element
const lottieContainer = ref<HTMLElement | null>(null)
let animationInstance: AnimationItem | null = null

onMounted(() => {
  console.log('Lottie Path:', props.path) // Check if path is correct
  console.log('Lottie Container:', lottieContainer.value) // Check if the container is set

  if (lottieContainer.value) {
    animationInstance = lottie.loadAnimation({
      container: lottieContainer.value,
      renderer: 'svg',
      loop: props.loop,
      autoplay: props.autoplay,
      path: props.path, // Path to the animation file
    })
  } else {
    console.error('Lottie container is null')
  }
})

onUnmounted(() => {
  if (animationInstance) {
    animationInstance.destroy()
  }
})
</script>
