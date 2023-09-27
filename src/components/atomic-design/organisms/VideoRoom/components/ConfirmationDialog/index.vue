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
      <div class="max-h-[600px] overflow-auto">
        <div class="p-4 max-w-[500px] mx-auto">
          <div class="bg-gray-500 rounded">
            <VideoPreview />
            <div class="p-3 flex border-t border-gray-600">
              <VideoToggle />
              <AudioToggle class="border-l pl-4" />
            </div>
          </div>
        </div>
        <Setting />
      </div>
      <div class="border-t flex p-4">
        <div class="ml-auto">
          <Button size="xl" color="light" class="mr-2">Cancel</Button>
          <Button size="xl" color="default">Join Room</Button>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, onMounted } from 'vue';
import { Button } from 'flowbite-vue'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue';

// relative components
import VideoPreview from './components/VideoPreview.vue';
import VideoToggle from './components/VideoToggle.vue';
import AudioToggle from './components/AudioToggle.vue';
import Setting from './components/Settings/index.vue'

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