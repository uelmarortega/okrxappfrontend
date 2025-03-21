<template>
  <div class="shadow-md rounded bg-white dark:bg-black-700">
    <div class="p-4 flex items-center select-none">
      <div class="mr-auto">
        <p class="mb-0 font-semibold text-gray-900 text-[.875rem] dark:text-black-400">{{ title }}</p>
      </div>
      <div class="flex">
        <Fa :icon="['fal', 'chevron-down']" :class="{ 'fa-rotate-180': showContent }"
          @click="showContent = !showContent" class="fa-md cursor-pointer mx-2 dark:text-black-400" />
      </div>
    </div>
    <div class="border-t dark:border-t-gray-600"></div>
    <div v-if="showContent" class="px-4">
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

const showContent = ref(true)
</script>
