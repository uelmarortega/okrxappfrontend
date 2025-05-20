<template>
  <div class="w-full">
    <Dropdown align="right" fullWidth>
      <template #trigger>
        <div class="relative" @click="isLoaded = true">
          <div class="relative">
            <Input
              ref="oneOnOneSearchInput"
              :value="selected"
              @input="handleChange"
              @change="searchInput = $event.target.value"
              class="text-sm border rounded pr-[25px] pl-3 py-2 dark:border-gray-600"
              placeholder="Select 1:1"
              :class="[
                form?.errors.has(field) ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              ]"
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
          :store="oneOnOneStore()"
          identifierField="user_id"
          class="w-full max-h-[200px] top-full translate-y-[1px]"
        >
          <template v-slot:body="item">
            <!-- item -->
            <button
              class="flex px-3 py-1 items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-black-700 dark:text-black-400 w-full text-left"
              @click="select(item)"
            >
              <slot v-if="useSlot" v-bind="item" />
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

//composables
import { useDebounceFn } from '@vueuse/core'

const searchInput = ref('')
const selected = ref('')
const emits = defineEmits(['selectedItem', 'clearItem'])

const props = defineProps({
  selectedOneOnOne: {
    type: Number
  },
  useSlot: Boolean,
  form: Object,
  field: String
})

const isLoaded = ref(false)
const oneOnOneSearchInput = ref<HTMLInputElement | null>(null)
const query = computed(() => {
  return {
    eager_loads: ['schedule'],
    search: searchInput.value
  }
})

function select(item: any) {
  emits('selectedItem', item)
  selected.value = item.name
  searchInput.value = ''

  if (props.form && props.field) {
    if (props.form.errors.has(props.field)) {
      props.form.errors.clear(props.field)
    }
  }
}

function clear() {
  emits('clearItem')
  selected.value = ''
  searchInput.value = ''
  oneOnOneSearchInput.value?.focus()
}

const handleChange = useDebounceFn((event) => {
  searchInput.value = event.target.value
}, 500)

defineExpose({
  clear,
  select
})
</script>
