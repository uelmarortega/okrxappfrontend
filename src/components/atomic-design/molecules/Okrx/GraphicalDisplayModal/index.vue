<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b px-4 py-4 dark:border-b-gray-600">
        <p class="font-bold dark:text-white">
          Top OKR
        </p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>
      <div class="relative p-4">
        <div class="rounded overflow-hidden border mb-3 dark:border-gray-600">
          <CardDisplay class="grow" :okrx="okrx" />
        </div>
        <div class="text-lg dark:text-black-400">
          Graphical View
        </div>
        <GraphicalDisplay :height="400" :okrx="okrx" class="dark:bg-black-900 dark:text-white" />
      </div>
      <Footer :okrx="okrx" />
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// common components
import GraphicalDisplay from '@/components/atomic-design/molecules/Okrx/GraphicalDisplay/index.vue'
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'

// relative components
import Footer from './components/Footer.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const modal = ref<typeof Modal>()
const view = ref<'status' | 'waypoints' | 'description' | 'settings' | 'connections'>('status')

// methods
function show(_view: typeof view.value = 'status') {
  if (modal.value) {
    modal.value.show()
    view.value = _view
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
