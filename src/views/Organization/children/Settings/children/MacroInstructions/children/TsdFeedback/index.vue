<template>
  <div>
    <div class="border-b flex dark:border-b-gray-600">
      <div class="text-lg font-semibold pb-3 dark:text-white">Customize 360 Degree Feedback</div>
    </div>

    <div class="my-5">
      <div class="text-sm text-gray-500 mb-2 dark:text-black-400">Description</div>
      <div class="border rounded p-3 bg-gray-100 dark:border-gray-600 dark:text-black-400 dark:bg-black-800">
        Team members receive feedback from the people who work around them.
      </div>
    </div>

    <div>
      <div class="flex border-b dark:border-b-gray-600">
        <div
          class="p-2 cursor-pointer"
          @click="view = 'forms'"
          :class="view == 'forms' ? 'text-primary border-b border-primary dark:border-white dark:text-white' : 'dark:text-black-400'"
        >
          Feedback Forms
        </div>
        <div
          class="p-2 cursor-pointer"
          @click="view = 'values'"
          :class="view == 'values' ? 'text-primary border-b border-primary dark:border-white dark:text-white' : 'dark:text-black-400'"
        >
          Organization Values Rating
        </div>
      </div>
    </div>

    <div>
      <Forms v-if="view == 'forms'" />
      <Values v-else-if="view == 'values'" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// relative components
import Forms from './components/Forms/index.vue'
import Values from './components/Values/index.vue'

// states
const view = ref<'forms' | 'values'>('forms')

//
</script>
