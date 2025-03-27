<template>
  <table ref="table" class="table-auto w-full">
    <thead class="border-b bg-[#F9FAFC]">
      <slot name="header" />
    </thead>
    <tbody>
      <tr class="border-b hover:bg-gray-100 relative" v-if="isUniqueFirstRow">
        <slot name="uniqueRow" />
      </tr>
      <tr v-for="row in items" :key="row[identifierField]" class="border-b hover:bg-gray-100 relative">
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
