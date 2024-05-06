<template>
  <div class="w-full px-3 pt-3">
    <div class="relative">
      <div class="relative flex">
        <Input
          class="w-full text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
          placeholder="Search Notes" :debounce="500" v-model="query.search" @change="$emit('searching')" />
        <div class="absolute inset-y-0 right-2 flex items-center">
          <Fa :icon="['fal', 'search']" class="text-gray-600" />
        </div>
      </div>
    </div>
  </div>

</template>
<script setup lang="ts">
//related components
import Input from '@/components/atomic-design/atoms/Input.vue'


defineProps({
  query: {
    type: Object,
    required: true
  }
})

</script>