<template>
  <!-- search -->
  <div class="relative mr-3">
    <div class="relative flex">
      <Input v-model="query.search"
        class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
        placeholder="Search Huddle" :debounce="500" style="width: 280px" />
      <div class="absolute inset-y-0 right-2 flex items-center">
        <Fa :icon="['fal', 'search']" class="text-gray-600" />
      </div>
    </div>
  </div>
  <!-- role -->
  <ButtonGroup v-model="query.role" :options="roleFilter" size="sm" class="mr-3" />
  <!-- client filter -->
  <FilterByClient class="mr-3" @client-selected="handleClient" />
  <!-- department filter -->
  <FilterByDepartment class="mr-3" @department-selected="handleDepartment" />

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
import { computed, ref, watch } from 'vue'
import { Button } from 'flowbite-vue'

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import FilterByClient from '@/components/atomic-design/molecules/FilterByClient.vue'
import FilterByDepartment from '@/components/atomic-design/molecules/FilterByDepartment.vue'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

//computed
const roleFilter = computed(() => [
  { label: 'All', value: null },
  { label: 'Leader', value: 'leader' },
  { label: 'Member', value: 'member' },
  { label: 'Observer', value: 'observer' }
])
const sortFilter = computed(() => [
  { label: 'Sort By Field', value: null },
  { label: 'Name', value: 'name' },
  { label: 'Department', value: 'department' },
  { label: 'Client', value: 'client' },
  { label: 'Archived Date', value: 'deleted_at' },
])

const orderBy = ref()

// methods
function handleSort(sort: any) {
  props.query.order_by = sort;
}
function switchOrder() {
  props.query.order_direction = props.query.order_direction == 'ASC' ? 'DESC' : 'ASC'
}
function handleClient(client: any) {
  props.query.client_id = client ? client.organization_id : null
}
function handleDepartment(department: any) {
  props.query.department_id = department ? department.department_id : null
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
