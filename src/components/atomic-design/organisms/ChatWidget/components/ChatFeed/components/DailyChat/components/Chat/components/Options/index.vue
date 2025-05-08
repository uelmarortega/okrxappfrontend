<template>
  <div>
    <Popper ref="popper" trigger="click-to-toggle">
      <template #trigger>
        <button size="xs" class="py-1 px-2 task-placeholder dark:text-black-400 dark:hover:text-white">
          <span class="cursor-pointer px-1">
            <Fa :icon="['fas', 'ellipsis-v']"></Fa>
          </span>
        </button>
      </template>
      <template #default="{ close }">
        <div class="py-1 min-w-[200px] text-sm dark:text-white">
          <list-group-item @click="edit(); close();">
            <template #prefix>
              <Fa :icon="['fal', 'pen']"></Fa>
            </template>
            Edit
          </list-group-item>
          <list-group-item @click="remove(); close()" class="!text-danger">
            <template #prefix>
              <Fa :icon="['fal', 'trash-alt']"></Fa>
            </template>
            Delete
          </list-group-item>
        </div>
      </template>
    </Popper>
    <EditModal ref="editModal" :chat="chat" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref } from 'vue'
import { ListGroupItem } from 'flowbite-vue'

// types
import type { Chat } from '@/types/Chat/Chat'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import { onClickOutside } from '@vueuse/core'

// relative components
import EditModal from './components/EditModal.vue'
import { chatStore } from '@/stores/chat/chat'

const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  }
})

// states
const editModal = ref<InstanceType<typeof EditModal>>()
const popper = ref<InstanceType<typeof Popper>>()

// methods
function edit() {
  editModal.value?.show()
}
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return chatStore().delete(props.chat.chat_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      // 
    }
  })
}

onClickOutside(popper, () => {
  popper.value?.close()
})

</script>
