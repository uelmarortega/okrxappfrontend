<template>
  <Modal ref="modal">
    <div class="w-[50rem]">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t dark:bg-black-700 dark:border-b-gray-600">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">Video Playback</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="w-full flex flex-col gap-y-4 p-2 bg-white rounded-b">
        <video ref="video" controls autoplay
          class="relative h-full w-full object-scale-down rounded" />
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { nextTick, ref } from 'vue'

//components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

const props = defineProps({
  videoUrl: {
    type: String,
    required: true,
  }
})

// refs
const modal = ref<typeof Modal | null>(null)
const video = ref<HTMLVideoElement>()

//functions
function show() {
  if (modal.value) {
    modal.value.show()
    nextTick(() => {
      if (video.value) {
        video.value.src = props.videoUrl
      }
    })
  }
}

function hide() {
  modal.value?.hide()
}

defineExpose({
  show,
  hide
})
</script>