<!-- this modal selector is used to select multiple users -->
<template>
  <Modal ref="modal">
    <div class="w-[600px] bg-white rounded dark:bg-black-700">
      <div class="flex px-4 py-4">
        <div>
          <h3 class="text-lg font-bold dark:text-white">{{ label }}</h3>
        </div>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
      </div>
      <div>
        <div class="p-4">
          <SearchSelect
            ref="searchSelect"
            @selectedItem="handleSelectedItem"
            :exclude-user-ids="computedExcludeUserIds"
          />
        </div>
        <div class="flex mt-5 p-3 border-t dark:border-t-gray-600">
          <div class="ml-auto">
            <button class="mr-5" @click="hide">Cancel</button>
            <Button :disabled="!selectedUser" @click="submit" variant="primary">
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// types
import { type User } from '@/types/User/User'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import SearchSelect from './SearchSelect.vue'

const props = defineProps({
  label: {
    type: String,
    default: 'Select User'
  },
  excludeUserIds: {
    type: Array<Number>,
    default: () => []
  }
})

const emit = defineEmits(['submit'])

// state
const modal = ref<typeof Modal>()
const selectedUser = ref<User | null>(null)
const searchSelect = ref<typeof SearchSelect>()

// computed
const computedExcludeUserIds = computed(() => {
  return [...props.excludeUserIds]
})

// methods
function submit() {
  hide()
  emit('submit', selectedUser.value)
  selectedUser.value = null
}
function handleSelectedItem(data: any) {
  selectedUser.value = data
}
function show() {
  if (modal.value) {
    modal.value.show()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

defineExpose({
  show,
  hide
})
</script>
