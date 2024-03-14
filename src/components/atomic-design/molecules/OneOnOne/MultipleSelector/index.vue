<!-- this modal selector is used to select multiple users -->
<template>
  <div class="p-4">
    <SearchSelect ref="searchSelect" @selectedItem="handleSelectedItem" :excludeIds="computedExcludeIds" />

    <div class="mt-3" v-if="selectedItems.length > 0">
      <div class="text-sm text-gray-600 mb-2">Selected 1on1s</div>

      <Item class="mr-3 mb-3" :oneOnOne="one_on_one" v-for="one_on_one in selectedItems" :key="one_on_one.one_on_one_id"
        @remove="handleRemove" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import SearchSelect from '../SearchSelect.vue'

// relative components
import Item from './components/Item.vue'

const props = defineProps({
  label: {
    type: String,
    default: 'Select Users'
  },
  excludeIds: {
    type: Array<Number>,
    default: () => []
  }
})

const emit = defineEmits(['submit'])

// state
const modal = ref<typeof Modal>()
const selectedItems = ref<OneOnOne[]>([])
const searchSelect = ref<typeof SearchSelect>()

// computed
const computedExcludeIds = computed(() => {
  return [...props.excludeIds, ...selectedItems.value.map((item) => item.one_on_one_id)]
})
const selectedIds = computed(() => {
  return selectedItems.value.map((item) => item.one_on_one_id)
})

// methods
function handleSelectedItem(data: any) {
  selectedItems.value.push(data)
  searchSelect.value?.clear()
}
function handleRemove(data: any) {
  selectedItems.value = selectedItems.value.filter((item) => item.one_on_one_id !== data.one_on_one_id)
}
function setSelected(one_on_ones: OneOnOne[]) {
  console.log(one_on_ones)
  selectedItems.value = one_on_ones
}
function clear() {
  selectedItems.value = []
}

defineExpose({
  selectedIds,
  setSelected,
  clear,
})
</script>
