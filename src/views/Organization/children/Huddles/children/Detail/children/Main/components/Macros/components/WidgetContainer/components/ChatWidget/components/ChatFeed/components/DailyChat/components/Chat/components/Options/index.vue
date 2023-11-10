<template>
  <div>
    <Dropdown text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer px-1">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item @click="edit">
          <template #prefix>
            <Fa :icon="['fal', 'pen']"></Fa>
          </template>
          Edit
        </list-group-item>
        <list-group-item @click="remove" class="!text-danger">
          <template #prefix>
            <Fa :icon="['fal', 'trash-alt']"></Fa>
          </template>
          Delete
        </list-group-item>
      </list-group>
    </Dropdown>
    <EditModal ref="editModal" :chat="chat" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref } from 'vue';
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'

// types
import type { Chat } from '@/types/Chat/Chat'

// relative components
import EditModal from './components/EditModal.vue'
import { chatStore } from '@/stores/chat/chat';

const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  }
})

// states
const editModal = ref<InstanceType<typeof EditModal>>()

// functions
function edit() {
  editModal.value?.show()
}
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return chatStore().delete(props.chat.chat_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'Message Removed.', 'success')
    }
  })
}

</script>