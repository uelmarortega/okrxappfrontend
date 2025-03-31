<template>
  <!-- search -->
  <div class="relative mr-3">
    <div class="relative flex">
      <Input v-model="query.search"
        class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
        placeholder="Search Report Outs" :debounce="500" style="width: 280px" />
      <div class="absolute inset-y-0 right-2 flex items-center">
        <Fa :icon="['fal', 'search']" class="text-gray-600" />
      </div>
    </div>
  </div>
  <!-- status -->
  <ButtonGroup v-model="query.status" :options="statusFilter" size="sm" class="mr-3" />
  <!-- role -->
  <ButtonGroup v-model="query.role" :options="roleOptions" size="sm" class="mr-3" />
  <!-- column name -->
  <Select @update:model-value="handleSort" v-model="orderBy" :options="sortFilter" size="sm" hasAppended />
  <div class="input-group-append">
    <Button color="light" class="rounded-none rounded-r-md py-[0.5rem] dark:!bg-black-600 dark:focus:ring-0"
      @click="switchOrder" size="xs">{{
        query.order_direction
      }}</Button>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { Button } from 'flowbite-vue'
import { ref, watch } from 'vue';

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

// refs
const orderBy = ref()

const statusFilter = [
  { label: 'All', value: null },
  { label: 'On-schedule', value: 'on-schedule' },
  { label: 'In-progress', value: 'in-progress' },
  { label: 'Completed', value: 'completed' }
]
const roleOptions = [
  { label: 'All', value: null },
  { label: 'Collaborator', value: 'collaborator' },
  { label: 'Reporter', value: 'reporter' },
]
const sortFilter = [
  { label: 'Sort By Field', value: null },
  { label: 'Name', value: 'name' },
  { label: 'Status', value: 'status' },
  { label: 'Schedule', value: 'schedule' },
  { label: 'Archived Date', value: 'deleted_at' },
]

//sort
function handleSort(sort: any) {
  props.query.order_by = sort
}

//sort
function switchOrder() {
  if (props.query.order_direction == 'ASC') {
    props.query.order_direction = 'DESC'
    return
  }
  props.query.order_direction = 'ASC'
}

watch(() => props.query, (newVal) => {
  orderBy.value = newVal.order_by
}, { immediate: true })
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
