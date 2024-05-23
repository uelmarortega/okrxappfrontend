<template>
  <div class="w-full">
    <Dropdown ref="dropdown" align="right" fullWidth>
      <template #trigger>
        <div class="relative" @click="isLoaded = true">
          <div class="relative">
            <Input
              ref="huddleSearchInput"
              :value="selected"
              @input="handleChange"
              @change="searchInput = $event.target.value"
              class="text-sm border border-gray-300 pr-[25px] pl-3 py-2"
              :class="[hasAppended ? 'rounded-l-none rounded-r-md' : 'rounded', inputClass]"
              placeholder="Select Huddle"
            />

            <button
              v-if="selected && !notClearable"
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
          :query="computedQuery"
          :store="huddleStore()"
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
              <div v-else>{{ item.name }}</div>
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

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

// stores
import { huddleStore } from '@/stores/huddle/huddle'

//composables
import { useDebounceFn } from '@vueuse/core'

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
  useSlot: Boolean,
  hasAppended: Boolean,
  notClearable: Boolean,
  inputClass: String
})

const dropdown = ref<InstanceType<typeof Dropdown>>()
const isLoaded = ref(false)
const huddleSearchInput = ref<HTMLInputElement  | null>(null)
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
  searchInput.value = ''
  emits('selectedItem', item)
}

function clear() {
  emits('clearItem', selected.value)
  selected.value = ''
  searchInput.value = ''
  huddleSearchInput.value?.focus()
}

const handleChange = useDebounceFn((event) => {
  searchInput.value = event.target.value
}, 800)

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
