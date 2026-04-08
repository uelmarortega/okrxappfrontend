<template>
  <div>
    <div class="p-6 flex">
      <div class="text-lg font-semibold dark:text-white">Other Apps Navigation</div>
      <div class="ml-auto">
        <Button @click="openModal">
          <Fa :icon="['fal', 'plus']" class="mr-2" />
          Add
        </Button>
      </div>
    </div>

    <div>
      <Table ref="table" :ajaxUrl="'other_apps'" identifierField="id" class="text-center dark:bg-black-900"
        tableClass="!bg-transparent">
        <template v-slot:header>
          <tr class="bg-gray-50 th:border-r dark:bg-black-700 dark:text-black-400">
            <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Icon</th>
            <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Name</th>
            <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Description</th>
            <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">URL</th>
            <th class="px-4 py-2 text-gray-700 border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Action</th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <ImageContainer class="bg-white mx-auto border rounded-lg" contain height="36px" width="36px" :src="row.icon" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:text-white dark:border-b-gray-700 dark:border-r-gray-700">
            {{ row.name }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:text-black-400 dark:border-b-gray-700 dark:border-r-gray-700">
            {{ row.description }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <a :href="row.url" target="_blank" class="text-primary hover:underline truncate block max-w-[200px]">
              {{ row.url }}
            </a>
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

  <AddOtherAppModal ref="addOtherAppModal" @saved="() => table?.fetch()" />
  <EditOtherAppModal ref="editOtherAppModal" @edited="() => table?.fetch()" />
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Button } from 'flowbite-vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import ImageContainer from '@/components/atomic-design/molecules/ImageContainer.vue'

// relative components
import AddOtherAppModal from './components/AddOtherAppModal.vue'
import EditOtherAppModal from './components/EditOtherAppModal.vue'

// stores
import { otherAppNavigationStore } from '@/stores/other_app_navigation'

// types
import type { OtherApp } from '@/stores/other_app_navigation'

// refs
const table = ref<InstanceType<typeof Table>>()
const addOtherAppModal = ref<InstanceType<typeof AddOtherAppModal>>()
const editOtherAppModal = ref<InstanceType<typeof EditOtherAppModal>>()

// functions
function openModal() {
  addOtherAppModal.value?.show()
}

function edit(app: OtherApp) {
  if (editOtherAppModal.value) {
    editOtherAppModal.value.setOtherApp(app)
    editOtherAppModal.value.show()
  }
}

function remove(app: OtherApp) {
  Swal.fire({
    title: `Remove ${app.name}`,
    text: 'Are you sure you want to remove this app?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return otherAppNavigationStore().delete(app.id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'App has been removed.', 'success')
      table.value?.fetch()
    }
  })
}
</script>
