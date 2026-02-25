<template>
  <Modal @hidden="hidden" ref="modal">
    <div class="w-[1000px] bg-white rounded relative dark:bg-black-700">
      <VideoPlayer
        class="rounded absolute object-cover w-[100%] h-[100%]"
        :video-feed="videoFeed"
        :is-self="isSelf"
      />
      <div class="flex items-center text-white px-6 py-4 absolute top-0 right-0">
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer text-lg" @click="hide" />
      </div>
      <Spatial class="w-[100%]" />
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Spatial from '@/components/atomic-design/atoms/icons/Spatial.vue'

// relative components
import VideoPlayer from './VideoPlayer.vue'
import type RemoteFeed from '@/lib/WebRtc/Handles/RemoteFeed'

const props = defineProps({
  videoFeed: {
    type: Object as PropType<RemoteFeed>,
    required: false
  },
  isSelf: {
    type: Boolean
  },
  currentSubstream: {
    type: Number,
    required: false,
    default: 0
  }
})

// state
const modal = ref<typeof Modal>()

const show = () => {
  if (modal.value) {
    modal.value.show()

    // increase video feed substream quality to 2
    if (props.videoFeed) {
      props.videoFeed.setCurrentSubstream(2)
    }
  }
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function hidden() {
  // decrease video feed substream quality to 0
  if (props.videoFeed) {
    props.videoFeed.setCurrentSubstream(props.currentSubstream, true)
  }
}

defineExpose({
  show,
  hide
})
</script>
