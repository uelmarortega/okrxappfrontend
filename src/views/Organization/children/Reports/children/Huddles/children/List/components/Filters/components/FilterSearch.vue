<template>
  <div>
    <!-- search -->
    <p class="mb-1">By {{ filterHeader }}</p>
    <div class="relative flex">
      <Input v-model="query.search"
        class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
        placeholder="Search Huddle" :debounce="500" style="width: 280px" />
      <div class="absolute inset-y-0 right-2 flex items-center">
        <Fa :icon="['fal', 'search']" class="text-gray-600" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'


const props = defineProps({
  query: {
    type: Object,
    required: true
  },
  filterHeader: {
    type: String,
    default: 'By Filters',
  }
})

</script>