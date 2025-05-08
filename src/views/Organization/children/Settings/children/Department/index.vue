<template>
  <div>
    <div class="p-6 flex">
      <div class="text-lg font-semibold dark:text-white">Department</div>
      <div class="ml-auto">
        <Button @click="openModal">
          <Fa :icon="['fal', 'plus']" class="mr-2" />
          Add
        </Button>
      </div>
    </div>

    <div>
      <Table ref="table" :ajaxUrl="'departments'" identifierField="department_id" class="text-center dark:bg-black-900"
        tableClass="!bg-transparent">
        <template v-slot:header>
          <tr class="bg-gray-50 th:border-r dark:bg-black-700 dark:text-black-400">
            <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Name</th>
            <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Description</th>
            <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Action</th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 dark:text-white dark:border-b-gray-700 dark:border-r-gray-700">
            {{ row.name }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            {{ row.description }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <button @click="edit(row)" class="p-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
              <Fa :icon="['fal', 'pen']"></Fa>
            </button>
            <button @click="remove(row)" class="p-2 hover:text-danger dark:text-black-400 dark:hover:text-white">
              <Fa :icon="['fal', 'trash-alt']"></Fa>
            </button>
          </td>
        </template>
      </Table>
    </div>
  </div>
  
  <AddDepartmentModal ref="addDepartmentModal" @saved="() => table?.fetch()"/>
  <EditDepartmentModal ref="editDepartmentModal" @edited="() => table?.fetch()"/>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Button } from 'flowbite-vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import AddDepartmentModal from './components/AddDepartmentModal.vue'
import EditDepartmentModal from './components/EditDepartmentModal.vue'

// store
import { departmentStore } from '@/stores/department/department'

// types
import type { Department } from '@/types/Department/Department'

// refs
const table = ref<InstanceType <typeof Table>>()
const addDepartmentModal = ref<InstanceType<typeof AddDepartmentModal>>()
const editDepartmentModal = ref<InstanceType<typeof EditDepartmentModal>>()

// functions
function openModal() {
  addDepartmentModal.value?.show()
}

function edit(department: Department) {
  if (editDepartmentModal.value) {
    editDepartmentModal.value.setDepartment(department)
    editDepartmentModal.value.show()
  }
}

function remove(department: Department) {
  Swal.fire({
    title: `Remove ${department.name} Department`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return departmentStore().delete(department.department_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'Department Removed.', 'success')
      table.value?.fetch()
    }
  })
}
</script>