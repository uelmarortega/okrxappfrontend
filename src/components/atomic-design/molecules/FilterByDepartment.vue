<template>
  <div>
    <Dropdown dontCloseOnContentClick align="right" width="[300px]">
      <template #trigger>
        <Button class="rounded-md py-[0.4rem] dark:!bg-black-600 dark:border-gray-600 dark:focus:ring-0" color="light"
          size="xs" @click="loadDepartment">
          <span class="text-[12px]">Filter by Department</span><span class="text-[12px]" v-if="selectedDepartment">: {{
            selectedDepartment }}</span></Button>
      </template>

      <template #content>
        <div class="w-[300px]">
          <div class="font-regular p-3 dark:text-black-400">Select Department</div>

          <!-- Search input field -->
          <div class="relative mr-3 pl-3 pb-1" v-if="!selectedDepartment">
            <div class="relative flex">
              <Input v-model="searchInput"
                class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
                placeholder="Search Department" :debounce="500" style="width: 350px" />
              <div class="absolute inset-y-0 right-2 flex items-center">
                <Fa :icon="['fal', 'search']" class="text-gray-600" />
              </div>
            </div>
          </div>

          <!-- selected section -->
          <div class="border p-2 mr-1 ml-1 pl-3 flex dark:border-gray-600" v-if="selectedDepartment">
            <p class="truncate w-[200px] dark:text-white">{{ selectedDepartment }}</p>

            <button type="button" class="absolute right-[0px] ml-auto px-3 hover:text-red-500" @click="unselect">
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" />
            </button>
          </div>

          <InfiniteScroll v-if="loaded && !selectedDepartment" :query="{ search: searchInput }"
            :store="departmentStore()" identifier-field="department_id" class="max-h-[350px] bg-white border-t dark:border-t-gray-600 dark:bg-black-600">
            <template v-slot:body="item">
              <!-- Filter departments based on search input -->
              <button class="w-full text-left px-3 py-1 hover:bg-gray-200 dark:text-black-400 dark:hover:bg-black-700" @click="selectDepartment(item)">
                {{ item.name }}
              </button>
            </template>
          </InfiniteScroll>
        </div>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref } from 'vue'
import { Button } from 'flowbite-vue'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

// stores
import { departmentStore } from '@/stores/department/department'

const emits = defineEmits(['departmentSelected'])
const loaded = ref(false)
const selectedDepartment = ref(null)
const searchInput = ref('')

function selectDepartment(department: any) {
  emits('departmentSelected', department)
  selectedDepartment.value = department.name
}

function loadDepartment() {
  loaded.value = true
}

function unselect() {
  emits('departmentSelected', null)
  selectedDepartment.value = null
}
</script>

<style lang="scss" scoped>
.item:hover {
  background: #f3f3f3;
}
</style>
