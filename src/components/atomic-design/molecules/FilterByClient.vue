<template>
  <div>
    <Dropdown dontCloseOnContentClick align="right" width="[350px]">
      <template #trigger>
        <Button class="rounded-md py-[0.4rem] dark:!bg-black-600 dark:border-gray-600 dark:focus:ring-0" color="light"
          size="xs" @click="loadClient">
          <span class="text-[12px]"> Filter by Client </span><span class="text-[12px]" v-if="selectedClient">: {{
            selectedClient }}</span></Button>
      </template>

      <template #content>
        <div class="w-[350px]">
          <div class="font-regular p-3 dark:text-black-400">Select Client</div>

          <!-- Search input field -->
          <div class="relative mr-3 pl-3 pb-1" v-if="!selectedClient">
            <div class="relative flex">
              <Input v-model="searchInput" class="text-sm border border-gray-300 rounded-md py-2 px-3"
                placeholder="Search Client" :debounce="500" style="width: 350px" />
              <div class="absolute inset-y-0 right-2 flex items-center">
                <Fa :icon="['fal', 'search']" class="text-gray-600" />
              </div>
            </div>
          </div>

          <!-- selected section -->
          <div class="border p-2 mr-1 ml-1 pl-3 flex dark:border-gray-600" v-if="selectedClient">
            <p class="truncate w-[200px] dark:text-white">{{ selectedClient }}</p>

            <button type="button" class="absolute right-[0px] ml-auto px-3 hover:text-red-500" @click="unselect">
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" />
            </button>
          </div>

          <InfiniteScroll v-if="loaded && !selectedClient" :store="organizationStore()" :query="{ search: searchInput }"
            identifier-field="organization_id" class="max-h-[350px] bg-white border-t dark:border-t-gray-600 dark:bg-black-600">
            <template v-slot:body="item">
              <!-- Filter clients based on search input -->
              <button class="w-full text-left px-3 py-1 hover:bg-gray-200 text-ellipsis whitespace-nowrap overflow-hidden dark:text-black-400 dark:hover:bg-black-700"
                v-tippy="{ content: `${item.name}`, placement: 'left' }" @click="selectClient(item)">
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
import { organizationStore } from '@/stores/organization/organization'

const emits = defineEmits(['clientSelected'])
const loaded = ref(false)
const selectedClient = ref(null)
const searchInput = ref('')

function selectClient(client: any) {
  emits('clientSelected', client)
  selectedClient.value = client.name
}

function loadClient() {
  loaded.value = true
}

function unselect() {
  emits('clientSelected', null)
  selectedClient.value = null
}
</script>

<style lang="scss" scoped>
.item:hover {
  background: #f3f3f3;
}
</style>
