<template>
  <Modal ref="modal">
    <div class="">
      <div class="bg-gray-50 p-2 flex justify-between items-center border-b rounded-t-md dark:bg-black-700 dark:border-b-gray-600">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">{{ label }}</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="flex flex-col gap-y-2 items-center justify-center bg-white px-4 py-4 rounded-b-md dark:bg-black-700">
        <SearchSelect ref="changeUserRef" id="change_user" :label="placeholder" @selectedItem="handleSelectUser"
          @clearItem="handleRemoveUser" />
        <button type="button" @click="changeUser" :disabled="user === null"
          class="text-white text-center flex justify-center rounded-3xl bg-green-400 hover:bg-green-500 shadow-sm px-3 py-2 disabled:bg-green-300">
          Okay
        </button>
      </div>
    </div>
  </Modal>
</template>
  
<script setup lang="ts">
//components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

//vue
import { ref } from 'vue'

//types
import type { User } from '@/types/User/User'

defineProps({
  label: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    required: true,
  }
})

// emit
const emit = defineEmits(['changeUser'])

//data
const changeUserRef = ref<typeof SearchSelect | null>(null)
const modal = ref<typeof Modal | null>(null)
const user = ref<User | null>(null)

//functions
function show() {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  modal.value?.hide()
}

function handleSelectUser(selectedUser: User) {
  user.value = selectedUser
}

function handleRemoveUser() {
  user.value = null
}

function selectUser(defaultUser: User) {
  changeUserRef.value?.select(defaultUser)
}

function changeUser() {
  emit('changeUser', user.value)
  hide()
}

defineExpose({
  show,
  hide,
  selectUser
})
</script>