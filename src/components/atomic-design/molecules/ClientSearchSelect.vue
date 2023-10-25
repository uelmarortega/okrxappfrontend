<template>
  <div class="w-100">
    <Dropdown align="right" fullWidth>
      <template #trigger>
        <div class="relative" @click="isLoaded = true">
          <div class="relative">
            <Input
              ref="clientSearchInput"
              :value="selected"
              @input="handleChange"
              @change="searchInput = $event.target.value"
              class="text-sm border border-gray-300 rounded pr-[25px] pl-3 py-2"
              placeholder="Select Client"
            />

            <button
              v-if="selected"
              type="button"
              class="absolute inset-y-0 right-2 flex items-center hover:text-red-500"
              @click="clear"
            >
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
            </button>
            <button type="button" class="absolute inset-y-0 right-2 flex items-center" v-else>
              <Fa :icon="['fal', 'chevron-down']" class="text-gray-600" />
            </button>
          </div>
        </div>
      </template>

      <template #content>
        <InfiniteScroll
          v-if="isLoaded"
          :query="query"
          :store="organizationStore()"
          identifierField="user_id"
          class="w-full max-h-[200px] top-full translate-y-[1px]"
        >
          <template v-slot:body="item">
            <!-- item -->
            <div
              class="flex px-3 py-1 items-center cursor-pointer hover:bg-gray-100"
              @click="select(item)"
            >
              <slot v-if="useSlot" v-bind="item" />
            </div>
          </template>
        </InfiniteScroll>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed } from 'vue'
import { Button } from 'flowbite-vue'

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

// stores
import { organizationStore } from '@/stores/organization/organization'

const searchInput = ref('')
const selected = ref('')
const emits = defineEmits(['selectedItem', 'clearItem'])

const props = defineProps({
  selectedUsers: {
    type: Object
  },
  useSlot: Boolean
})

let debounceTimeout: any = null
const isLoaded = ref(false)
const clientSearchInput = ref(null)
const query = computed(() => {
  return {
    search: searchInput.value
  }
})

function select(item: any) {
  emits('selectedItem', item)
  selected.value = item.name
  searchInput.value = ''
}

function clear() {
  emits('clearItem')
  selected.value = ''
  searchInput.value = ''
  // @ts-ignore: Object is possibly 'null'.
  clientSearchInput.value.focus()
}

function handleChange(event: any) {
  clearTimeout(debounceTimeout)

  debounceTimeout = setTimeout(() => {
    searchInput.value = event.target.value
  }, 500)
}

defineExpose({
  clear
})
</script>
