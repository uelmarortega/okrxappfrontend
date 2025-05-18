<template>
  <div class="shadow-md rounded bg-white dark:bg-black-600">
    <div class="p-4 flex items-center select-none">
      <div class="mr-auto">
        <slot name="header"></slot>
      </div>
      <div class="flex">
        <Fa :icon="['fal', 'chevron-down']" :class="{ 'fa-rotate-180': showContent }"
          @click="showContent = !showContent" class="fa-md cursor-pointer mx-2 dark:text-black-400 dark:hover:text-white" />
      </div>
    </div>
    <div class="border-t dark:border-t-gray-600"></div>
    <div v-show="showContent" class="">
      <slot name="body"></slot>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showContent = ref(true)
</script>