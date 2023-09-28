<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded">
      <div class="flex items-center border-b px-6 py-4">
        <div class="font-bold text-gray-900">
          Choose video and audio options
          <div class="text-sm text-gray-500">
            Click <b>Join Room</b> afterwards.
          </div>
        </div>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div class="p-4">
        <VideoPreview />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, onMounted } from 'vue';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue';

// relative components
import VideoPreview from './components/VideoPreview.vue';

// state
const modal = ref<typeof Modal>()

const show = () => {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

onMounted(() => {
  show()
})

defineExpose({
  show,
  hide
})
</script>