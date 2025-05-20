<template>
  <div class="w-full">
    <Dropdown align="right" fullWidth>
      <template #trigger="{ show }">
        <div class="relative" @click="isLoaded = true">
          <div class="relative">
            <Input
              v-model="searchInput"
              class="text-sm border pr-[25px] px-3 dark:border-gray-600"
              :class="[
                hasAppended ? 'rounded-l-none rounded-r-md' : 'rounded-md',
                height,
                form?.errors.has(field) ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              ]"
              :placeholder="`Select ${label}`"
              :debounce="700"
              @keydown.enter="show"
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
          :store="oneOnOneStore()"
          identifierField="user_id"
          class="w-full max-h-[200px] top-full"
        >
          <template v-slot:body="item">
            <!-- item -->
            <button
              class="flex px-3 py-1 items-center hover:bg-gray-100 cursor-pointer dark:hover:bg-black-700 w-full text-left"
              @click="select(item)"
            >
              <div class="text-sm font-medium text-gray-900 dark:text-black-400">
                {{ item.name }}
              </div>
            </button>
          </template>
        </InfiniteScroll>
      </template>
    </Dropdown>
    <HasError v-if="form" :form="form" :field="field" />
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed } from 'vue'

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
//@ts-ignore
import { HasError } from 'vform/src/components/tailwind'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const searchInput = ref('')
const selected = ref(null)
const emits = defineEmits(['selectedItem', 'clearItem'])

const props = defineProps({
  label: {
    type: String,
    default: 'a 1on1'
  },
  excludeIds: {
    type: Object
  },
  size: {
    type: String,
    default: 'md'
  },
  additionQuery: Object,
  useSlot: Boolean,
  hasAppended: Boolean,
  form: Object,
  field: String
})

const isLoaded = ref(false)
const query = computed(() => {
  return {
    search: searchInput.value,
    //make sure there's exception in the backend
    exceptions: props.excludeIds,
    ...props.additionQuery
  }
})

const height = computed(() => {
  if (props.size === 'sm') {
    return 'h-[33.2px]'
  } else {
    return 'h-[40px]'
  }
})

function select(item: any) {
  selected.value = item
  searchInput.value = item.name
  emits('selectedItem', item)

  if (props.form && props.field) {
    if (props.form.errors.has(props.field)) {
      props.form.errors.clear(props.field)
    }
  }
}

function defaultSelected(item: any) {
  selected.value = item
  searchInput.value = item.name
}

function clear() {
  emits('clearItem', selected.value)
  selected.value = null
  searchInput.value = ''
}

defineExpose({
  clear,
  select,
  defaultSelected
})
</script>

<style lang="scss" scoped>
.avatar-container {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}
</style>
