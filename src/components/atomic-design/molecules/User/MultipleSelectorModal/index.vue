<!-- this modal selector is used to select multiple users -->
<template>
  <Modal ref="modal">
    <div class="w-[600px] bg-white rounded dark:bg-black-700">
      <div class="flex px-4 py-4">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">{{ label }}</h1>
        </div>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>
      <div>
        <div class="p-4">
          <SearchSelect
            ref="searchSelect"
            @selectedItem="handleSelectedItem"
            :exclude-user-ids="computedExcludeUserIds"
          />

          <div class="mt-3" v-if="selectedUsers.length > 0">
            <div class="text-sm text-gray-600 mb-2 dark:text-black-400">Selected Users</div>

            <Item
              class="mr-3 mb-3"
              :user="user"
              v-for="user in selectedUsers"
              :key="user.user_id"
              @remove="handleRemove"
            />
          </div>
        </div>
        <div class="flex mt-5 p-3 border-t dark:border-t-gray-600">
          <div class="ml-auto">
            <button class="mr-5 dark:text-black-400" @click="hide">Cancel</button>
            <Button :disabled="selectedUsers.length == 0" @click="submit" variant="primary">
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
import SearchSelect from '../SearchSelect.vue'

// relative components
import Item from './components/Item.vue'

const props = defineProps({
  label: {
    type: String,
    default: 'Select Users'
  },
  excludeUserIds: {
    type: Array<Number>,
    default: () => []
  }
})

const emit = defineEmits(['submit'])

// state
const modal = ref<typeof Modal>()
const selectedUsers = ref<User[]>([])
const searchSelect = ref<typeof SearchSelect>()

// computed
const computedExcludeUserIds = computed(() => {
  return [...props.excludeUserIds, ...selectedUsers.value.map((user) => user.user_id)]
})

// methods
function submit() {
  hide()
  emit('submit', selectedUsers.value)
  selectedUsers.value = []
}
function handleSelectedItem(data: any) {
  selectedUsers.value.push(data)
  searchSelect.value?.clear()
}
function handleRemove(data: any) {
  selectedUsers.value = selectedUsers.value.filter((user) => user.user_id !== data.user_id)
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
