<template>
  <nav class="flex" aria-label="Breadcrumb">
    <ol class="inline-flex items-center space-x-1 md:space-x-3">
      <li v-for="(item, index) in items" :key="index" class="inline-flex items-center">
        <Fa :icon="['fal', 'chevron-right']" class="mr-2" v-if="index !== 0" />
        <span
          class="inline-flex items-center font-medium text-gray-700 dark:text-gray-400 dark:hover:text-white"
        >
          {{ item.text }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
const pros = defineProps({
  items: {
    type: Object,
    required: true
  }
})
</script>
