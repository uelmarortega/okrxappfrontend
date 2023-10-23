<template>
  <div>
    <Dropdown dontCloseOnContentClick align="right" width="[300px]">
      <template #trigger>
        <Button class="py-[0.5rem]" color="light" @click="loadDepartment">
          Filter by Department<span v-if="selectedDepartment"
            >: {{ selectedDepartment }}</span
          ></Button
        >
      </template>

      <template #content>
        <div class="w-[300px]">
          <div class="font-regular p-3">Select Department</div>

          <!-- Search input field -->
          <div class="relative mr-3 pl-3 pb-1" v-if="!selectedDepartment">
            <div class="relative flex">
              <Input
                v-model="searchInput"
                class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300"
                placeholder="Search Department"
                :debounce="500"
                style="width: 350px"
              />
              <div class="absolute inset-y-0 right-2 flex items-center">
                <Fa :icon="['fal', 'search']" class="text-gray-600" />
              </div>
            </div>
          </div>

          <!-- selected section -->
          <div class="border p-2 mr-1 ml-1 pl-3 flex" v-if="selectedDepartment">
            <p class="truncate w-[200px]">{{ selectedDepartment }}</p>

            <button
              type="button"
              class="absolute right-[0px] ml-auto px-3 hover:text-red-500"
              @click="unselect"
            >
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
            </button>
          </div>

          <InfiniteScroll
            v-if="loaded && !selectedDepartment"
            :query="{}"
            :store="departmentStore()"
            identifier-field="department_id"
            class="!absolute w-full max-h-[350px] top-full translate-y-[1px]"
          >
            <template v-slot:body="item">
              <!-- Filter departments based on search input -->
              <div
                class="cursor-pointer px-3 py-1"
                @click="selectDepartment(item)"
                v-if="item.name.toLowerCase().includes(searchInput.toLowerCase())"
              >
                {{ item.name }}
              </div>
            </template>
          </InfiniteScroll>
        </div>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, watch } from 'vue'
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
  selectedDepartment.value = null
}
</script>

<style lang="scss" scoped>
.item:hover {
  background: #f3f3f3;
}
</style>
