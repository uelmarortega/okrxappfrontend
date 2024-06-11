<template>
  <div class="rounded">
    <div @click="showContent = !showContent" class="py-3 flex items-center select-none">
      <div class="mr-auto w-full">
        <p class="mb-0  text-base text-gray-600 text-ellipsis whitespace-nowrap overflow-hidden">{{ `${title} (${item})`
          }}</p>
      </div>
      <Fa v-tippy="description" class="fa-sm text-gray-500 cursor-pointer mr-2 info-icon"
        :icon="['fal', 'info-circle']" />
      <Fa :icon="['fal', 'chevron-down']" :class="{ 'fa-rotate-180': showContent }"
        class="fa-md text-gray-700 cursor-pointer" />
    </div>
    <div v-if="showContent" class="pb-3">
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
  },
  item: {
    type: Number,
    required: true
  },
})

const showContent = ref(true)
</script>

<style lang="scss" scoped>
.col-span-3 .info-icon {
  display: none;
}
</style>