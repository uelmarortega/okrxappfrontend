<template>
  <table ref="table" class="table-auto w-full dark:text-black-400">
    <thead class="border-b bg-[#F9FAFC] dark:bg-black-900 dark:border-b-gray-700">
      <slot name="header" />
    </thead>
    <tbody>
      <tr class="border-b hover:bg-gray-100 relative dark:border-b-gray-700 dark:hover:bg-black-800" v-if="isUniqueFirstRow">
        <slot name="uniqueRow" />
      </tr>
      <tr v-for="row in items" :key="row[identifierField]" class="border-b hover:bg-gray-100 relative dark:hover:bg-black-800 dark:border-b-gray-700">
        <slot name="body" v-bind="row" />
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  },
  identifierField: {
    type: String,
    default: 'id'
  },
  isUniqueFirstRow: Boolean
})
</script>
