<template>
  <Modal ref="modal">
    <div class="flex flex-col w-[500px] h-[90vh] bg-white dark:bg-black-700 rounded">
      <div class="flex items-center border-b dark:border-b-gray-600 px-6 py-4">
        <p class="font-bold text-gray-900 dark:text-white">OKRX Comment</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>
      <div class="border-b dark:border-b-gray-600 p-3">
        <OkrxPreview :okrx="okrx"/>
      </div>
      <div class="grow">
        <ChatWidget ref="chatWidget" :chatable-id="okrx.okrx_id" chatable-type="okrx" :unreadChatsCount="okrx.unread_chats_count" />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// custom types
import type { Okrx } from '@/types/Okrx/Okrx';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import ChatWidget from '@/components/atomic-design/organisms/ChatWidget/index.vue'

// relative components
import OkrxPreview from './components/OkrxPreview/index.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const modal = ref<InstanceType <typeof Modal>>()
const chatWidget = ref<InstanceType <typeof ChatWidget>>()

// functions
function show() {
  if (modal.value) {
    modal.value.show()
    setTimeout(() => {
      chatWidget.value?.focus()
    }, 500)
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