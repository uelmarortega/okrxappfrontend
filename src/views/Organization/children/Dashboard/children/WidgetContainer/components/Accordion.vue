<template>
  <div class="shadow-md rounded bg-white">
    <div @click="showContent = !showContent" class="p-4 flex items-center select-none">
      <div class="mr-auto">
        <p class="mb-0 font-semibold text-gray-800 text-[.875rem]">{{ title }}</p>
      </div>
      <Fa :icon="['fal', 'chevron-down']" :class="{ 'fa-rotate-180': showContent }" class="fa-md cursor-pointer" />
    </div>
    <div class="border-t"></div>
    <div v-if="showContent" class="p-4">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  title: {
    type: String,
    required: true
  },
})

const showContent = ref(false)
</script>
