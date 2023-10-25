<template>
  <!-- search -->
  <div class="relative mr-3">
    <div class="relative flex">
      <Input
        v-model="search"
        class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300"
        placeholder="Search Huddle"
        :debounce="500"
        style="width: 280px"
      />
      <div class="absolute inset-y-0 right-2 flex items-center">
        <Fa :icon="['fal', 'search']" class="text-gray-600" />
      </div>
    </div>
  </div>
  <!-- role -->
  <ButtonGroup v-model="selectedRoleFilter" :options="roleFilter" size="sm" class="mr-3" />
  <!-- client filter -->
  <FilterByClient class="mr-3" @client-selected="handleClient" />
  <!-- department filter -->
  <FilterByDepartment class="mr-3" @department-selected="handleDepartment" />

  <Select @update:model-value="handleSort" :options="sortFilter" size="sm" hasAppended />
  <div class="input-group-append">
    <Button color="light" class="rounded-none rounded-r-md py-[0.45rem]" @click="switchOrder">{{
      order
    }}</Button>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, watch } from 'vue'
import { Button } from 'flowbite-vue'

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import FilterByClient from '@/components/atomic-design/molecules/FilterByClient.vue'
import FilterByDepartment from '@/components/atomic-design/molecules/FilterByDepartment.vue'

const search = ref(null)
const selectedRoleFilter = ref(null)
const selectedOrderFilter = ref(null)
const order = ref('ASC')
const clientId = ref(null)
const departmentId = ref(null)

const roleFilter = [
  { label: 'All', value: null },
  { label: 'Leader', value: 'leader' },
  { label: 'Member', value: 'member' },
  { label: 'Observer', value: 'observer' }
]
const sortFilter = [
  { label: 'Sort By Field', value: null },
  { label: 'Name', value: 'name' },
  { label: 'Department', value: 'department' },
  { label: 'Client', value: 'client' }
]

const emit = defineEmits(['filterQuery'])

const filterQuery: any = computed(() => {
  return {
    search: search,
    role: selectedRoleFilter,
    order_by: selectedOrderFilter,
    client_id: clientId,
    department_id: departmentId,
    order_direction: order
  }
})

//sort
function handleSort(sort: any) {
  selectedOrderFilter.value = sort
}

//sort
function switchOrder() {
  if (order.value == 'ASC') {
    order.value = 'DESC'
    return
  }
  order.value = 'ASC'
}

//client
function handleClient(client: any) {
  clientId.value = client.organization_id
}

//department
function handleDepartment(department: any) {
  departmentId.value = department.department_id
}

watch(
  [search, selectedRoleFilter, selectedOrderFilter, order, clientId, departmentId],
  () => {
    emit('filterQuery', filterQuery)
  },
  { immediate: false }
)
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
