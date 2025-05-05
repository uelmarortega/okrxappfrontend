<template>
  <div class="w-full">
    <Dropdown align="right" fullWidth>
      <template #trigger>
        <div class="relative" @click="isLoaded = true">
          <Input
            ref="clientSearchInput"
            :value="selected"
            @input="handleChange"
            @change="searchInput = $event.target.value"
            class="text-base border border-gray-300 pr-[25px] pl-3"
            :class="[hasAppended ? 'rounded-l-none rounded-r-md' : 'rounded', padding]"
            placeholder="Select Department"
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
      </template>

      <template #content>
        <InfiniteScroll
          v-if="isLoaded"
          :query="query"
          :store="departmentStore()"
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
import { departmentStore } from '@/stores/department/department'

//composables
import { useDebounceFn } from '@vueuse/core'

//type
import type { Department } from '@/types/Department/Department'

const searchInput = ref('')
const selected = ref('')
const emits = defineEmits(['selectedItem', 'clearItem'])

const props = defineProps({
  excludeDepartmentIds: {
    type: Array
  },
  size: {
    type: String,
    default: 'sm'
  },
  useSlot: Boolean,
  hasAppended: Boolean,
  eagerLoad: Array
})

const isLoaded = ref(false)
const clientSearchInput = ref<HTMLInputElement | null>(null)
const query = computed(() => {
  return {
    search: searchInput.value,
    eager_loads: props.eagerLoad,
    exceptions: props.excludeDepartmentIds
  }
})

const padding = computed(() => {
  if (props.size === 'sm') {
    return 'py-1'
  } else if (props.size === 'md') {
    return 'py-[0.375rem]'
  } else if (props.size === 'lg') {
    return 'py-4'
  }
  return
})

function select(item: Department) {
  emits('selectedItem', item)
  selected.value = item.name
  searchInput.value = ''
}

function clear() {
  emits('clearItem')
  selected.value = ''
  searchInput.value = ''
  clientSearchInput.value?.focus()
}

const handleChange = useDebounceFn((event) => {
  searchInput.value = event.target.value
}, 500)

defineExpose({
  clear,
  select
})
</script>
