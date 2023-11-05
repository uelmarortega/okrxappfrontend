<template>
  <!-- search -->
  <div class="relative mr-3">
    <div class="relative flex">
      <Input
        v-model="query.search"
        class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300"
        placeholder="Search Member"
        :debounce="500"
        style="width: 280px"
      />
      <div class="absolute inset-y-0 right-2 flex items-center">
        <Fa :icon="['fal', 'search']" class="text-gray-600" />
      </div>
    </div>
  </div>
  <!-- status filter -->
  <FilterByStatus class="mr-3" @status-selected="handleStatus" />
</template>

<script setup lang="ts">
//npm dependencies
import FilterByStatus from './components/FilterByStatus.vue'

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

//status
function handleStatus(status: any) {
  props.query.status = status
}
</script>

<style scoped>
.append-inner-icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 2px;
  width: 32px;
}
</style>
