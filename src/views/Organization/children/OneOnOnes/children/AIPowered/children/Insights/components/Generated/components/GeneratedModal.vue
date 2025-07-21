<template>
  <Modal ref="modal">
    <div class="w-[50rem] bg-white rounded text-center dark:bg-black-700">
      <div class="w-full">
        <div class="flex justify-center">
          <LottieAnimation
            class="mt-10 mb-5"
            path="/json/ai_powered/insights-generated.json"
            :loop="true"
            :autoplay="true"
          />
        </div>
        <div class="text-[30px] font-bold mb-3 dark:text-white">Pre-meeting Insights Generated</div>
        <div class="text-md mb-5 dark:text-black-400">
          Your customized insights are ready to guide your upcoming discussion.
        </div>
        <div></div>
        <div class="pb-8">
          <button
            type="button"
            @click="hide"
            class="px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300 text-white border border-[#4D11F6] bg-[linear-gradient(110deg,#4D11F6,45%,#0f4acb,55%,#4D11F6)] bg-[length:200%_100%] animate-shimmer"
          >
            View
            <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
          </button>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

//components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import LottieAnimation from '@/components/atomic-design/atoms/LottieAnimation.vue'

// refs
const modal = ref<typeof Modal | null>(null)

//functions
function show() {
  if (modal.value) {
    modal.value.show()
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
