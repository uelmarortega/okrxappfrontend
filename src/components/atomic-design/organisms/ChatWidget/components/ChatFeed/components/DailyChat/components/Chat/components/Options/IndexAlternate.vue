<template>
    <div>
        <button size="xs" class="py-1 px-2 task-placeholder" @click="enableOptions">
          <span class="cursor-pointer px-1">
            <Fa :icon="['fas', 'ellipsis-v']" ></Fa>
          </span>
        </button>
        <div v-if="showOptions" class="w-[150px] absolute mt-1 bg-white rounded">
            <list-group-item @click="edit()">
              <template #prefix>
                <Fa :icon="['fal', 'pen']"></Fa>
              </template>
              Edit
            </list-group-item>
            <list-group-item @click="remove()" class="!text-danger">
              <template #prefix>
                <Fa :icon="['fal', 'trash-alt']"></Fa>
              </template>
              Delete
            </list-group-item>
        </div>
        <EditModal ref="editModal" :chat="chat" />
    </div>

</template>
<script setup lang="ts">
//npm dependencies
import { ref, type PropType } from 'vue';
import { ListGroupItem } from 'flowbite-vue'

// types
import type { Chat } from '@/types/Chat/Chat'

// relative components
import EditModal from './components/EditModal.vue'
import { chatStore } from '@/stores/chat/chat'

const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  }
})


const showOptions = ref(false)

function enableOptions() {
    showOptions.value = !showOptions.value 
}   

// states
const editModal = ref<InstanceType<typeof EditModal>>()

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
      // 
    }
  })
}
</script>