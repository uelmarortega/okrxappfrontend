<template>
  <div class="w-full">
    <Dropdown ref="dropdown" align="right" fullWidth>
      <template #trigger>
        <div class="relative" @click="isLoaded = true">
          <div class="relative">
            <Input
              ref="huddleSearchInput"
              v-model="searchInput"
              class="text-sm border border-gray-300 pr-[25px] pl-3 py-2"
              :class="[hasAppended ? 'rounded-l-none rounded-r-md' : 'rounded', inputClass]"
              placeholder="Select Huddle"
              :debounce="700"
            />

            <button
              v-if="selected && !notClearable"
              type="button"
              class="absolute inset-y-0 right-2 flex items-center hover:text-red-500"
              @click="clear"
            >
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-white" />
            </button>
            <button type="button" class="absolute inset-y-0 right-2 flex items-center" v-else>
              <Fa :icon="['fal', 'chevron-down']" class="text-gray-600 dark:text-white" />
            </button>
          </div>
        </div>
      </template>

      <template #content>
        <InfiniteScroll
          v-if="isLoaded"
          :query="computedQuery"
          :store="huddleStore()"
          identifierField="user_id"
          class="w-full max-h-[200px] top-full translate-y-[1px]"
        >
          <template v-slot:body="item">
            <!-- item -->
            <button
              class="flex px-3 py-1 items-center cursor-pointer hover:bg-gray-100 dark:text-black-400 dark:hover:bg-black-700 dark:hover:text-white w-full text-left"
              @click="select(item)"
            >
              <slot v-if="useSlot" v-bind="item" />
              <div v-else>{{ item.name }}</div>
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
import { huddleStore } from '@/stores/huddle/huddle'

const searchInput = ref('')
const selected = ref('')
const emits = defineEmits(['selectedItem', 'clearItem'])

const props = defineProps({
  excludeHuddleIds: {
    type: Array
  },
  query: {
    type: Object,
    default: () => ({})
  },
  placeholder: {
    type: String,
    default: 'Select Huddle'
  },
  useSlot: Boolean,
  hasAppended: Boolean,
  notClearable: Boolean,
  inputClass: String
})

const dropdown = ref<InstanceType<typeof Dropdown>>()
const isLoaded = ref(false)
const huddleSearchInput = ref<HTMLInputElement | null>(null)
const computedQuery = computed(() => {
  return {
    search: searchInput.value,
    eager_loads: ['huddleUsers.user.profile'],
    exceptions: props.excludeHuddleIds,
    ...props.query
  }
})

function select(item: any) {
  selected.value = item.name
  searchInput.value = item.name
  emits('selectedItem', item)
}

function clear() {
  emits('clearItem', selected.value)
  selected.value = ''
  searchInput.value = ''
  huddleSearchInput.value?.focus()
}

defineExpose({
  clear,
  select,
  focus() {
    huddleSearchInput.value?.focus()
    isLoaded.value = true
    dropdown.value?.show()
  }
})
</script>
