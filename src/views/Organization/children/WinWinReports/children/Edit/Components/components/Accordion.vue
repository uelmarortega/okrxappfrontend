<template>
  <div class="shadow-md rounded dark:border-gray-600 dark:border">
    <div @click="showContent = !showContent" class="px-4 py-3 flex items-center select-none">
      <div class="mr-auto">
        <p class="mb-0 font-semibold text-gray-800 text-[.875rem] dark:text-black-400">{{ title }}</p>
        <p class="mb-0 text-gray-600 text-[.875rem] dark:text-black-400/80">
          {{ description }}
        </p>
      </div>
      <Fa
        :icon="['fal', 'chevron-down']"
        :class="{ 'fa-rotate-180': showContent }"
        class="fa-lg cursor-pointer dark:text-black-400"
      />
    </div>
    <div v-if="showContent" class="px-4 py-3">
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
  description: {
    type: String,
    required: true
  }
})

const showContent = ref(false)
</script>
