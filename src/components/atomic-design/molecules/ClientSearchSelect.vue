<template>
  <div class="w-full">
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
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" />
            </button>
            <button type="button" class="absolute inset-y-0 right-2 flex items-center" v-else>
              <Fa :icon="['fal', 'chevron-down']" class="text-gray-600 dark:text-black-400" />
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
          class="w-full max-h-[200px] top-full translate-y-[1px] dark:text-black-400"
        >
          <template v-slot:body="item">
            <!-- item -->
            <button
              class="flex px-3 py-1 items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-black-700 w-full text-left"
              @click="select(item)"
            >
              <slot v-if="useSlot" v-bind="item" />
            </button>
          </template>
        </InfiniteScroll>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed } from 'vue'

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

// stores
import { organizationStore } from '@/stores/organization/organization'

//composables
import { useDebounceFn } from '@vueuse/core'

const searchInput = ref('')
const selected = ref('')
const emits = defineEmits(['selectedItem', 'clearItem'])

defineProps({
  selectedClient: {
    type: Number
  },
  useSlot: Boolean
})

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

function defaultSelected(item: any) {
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

const handleChange = useDebounceFn((event) => {
  searchInput.value = event.target.value
}, 500)

defineExpose({
  clear,
  select,
  defaultSelected
})
</script>
