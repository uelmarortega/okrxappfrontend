<template>
  <table ref="table" class="table-auto w-full dark:text-gray-400">
    <thead class="border-b bg-[#F9FAFC] dark:bg-gray-900 dark:border-gray-500">
      <slot name="header" />
    </thead>
    <tbody>
      <tr v-for="row in items" :key="row[identifierField]"
        class="border-b hover:bg-gray-100 relative dark:hover:bg-gray-800">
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
})
</script>
