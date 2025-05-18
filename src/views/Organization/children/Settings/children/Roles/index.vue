<template>
  <div>
    <div class="p-6 flex">
      <div class="text-lg font-semibold dark:text-white">Roles and Permissions</div>
      <div class="ml-auto">
        <Button @click="create" class="dark:focus:ring-0">
          <Fa :icon="['fal', 'plus']" class="mr-2"/>
          Add
        </Button>
      </div>
    </div>

    <Table @loaded="handleLoaded" ref="table" :query="query" :ajaxUrl="'roles'" identifierField="role_id" tableClass="!bg-transparent" class="border-x-0 dark:bg-black-900">
      <template v-slot:header>
        <tr class="bg-gray-50 th:border-r dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-2 text-gray-700 dark:text-black-400 border-r dark:border-r-gray-700 font-bold text-base w-[200px]">Name</th>
          <th class="px-4 py-2 text-gray-700 dark:text-black-400 border-r dark:border-r-gray-700 font-bold text-base">Description</th>
          <th class="px-4 py-2 text-gray-700 dark:text-black-400 border-r dark:border-r-gray-700 font-bold text-base">Members</th>
          <th class="px-4 py-2 text-gray-700 dark:text-black-400 border-r dark:border-r-gray-700 font-bold text-base">Actions</th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 dark:text-white dark:border-b-gray-700 dark:border-r-gray-700">
          <Name :role="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 w-[300px] dark:text-black-400 dark:border-b-gray-700 dark:border-r-gray-700">
          <Description :role="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 w-[300px] dark:text-black-400 dark:border-b-gray-700 dark:border-r-gray-700">
          <Members :role="row" />
        </td>
        <td class="border-r border-b text-base py-2 px-4 w-[300px] text-center dark:text-white dark:border-b-gray-700 dark:border-r-gray-700">
          <Action :role="row" @deleted="reload" />
        </td>
      </template>
    </Table>
    <Create @created="reload" ref="createModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Button } from 'flowbite-vue'

// stores
import { roleStore } from '@/stores/role/role';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import Create from './components/Create/index.vue'
import Name from './components/Name.vue'
import Description from './components/Description.vue'
import Members from './components/Members/index.vue'
import Action from './components/Action.vue'

// state
const query = ref({
  search: null,
  eager_loads: ['limitedUsers.profile'],
  eager_load_counts: ['users'],
})
const table = ref<InstanceType <typeof Table>>()
const createModal = ref<InstanceType <typeof Create>>()

// methods
function reload() {
  table.value?.fetch()
}
function create() {
  createModal.value?.show()
}
function handleLoaded(data: any) {
  roleStore().merge(data.data)
}
</script>
