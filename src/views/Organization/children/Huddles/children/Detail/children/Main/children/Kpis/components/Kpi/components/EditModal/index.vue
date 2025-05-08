<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded px-4 py-5 dark:bg-black-700">
      <div class="flex items-center pb-2">
        <p class="text-[16px] text-gray-700 font-semibold dark:text-white">
          {{ kpi.objective_statement }}
        </p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>
      <div>
        <div class="border-b dark:border-b-gray-600">
          <!-- navigation -->
          <div class="flex">
            <div v-for="tab in tabs" :key="tab.view" @click="view = tab.view"
              class="py-3 text-base font-medium cursor-pointer"
              :class="view == 'connections' ? 'border-b-2 border-primary text-primary dark:text-white dark:border-b-white' : 'text-gray-500'">
              <Fa :icon="tab.icon" class="mr-2" />
              {{ tab.name }}
            </div>
          </div>
        </div>
        <div class="min-h-[500px] relative">
          <Connections :okrx="kpi" v-if="view === 'connections'" />
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Connections from '@/components/atomic-design/molecules/Okrx/EditModal/components/Connections/index.vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

defineProps({
  kpi: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const tabs = [
  {
    name: 'Connections',
    view: 'connections',
    icon: ['fas', 'chart-network']
  }
]

const modal = ref<typeof Modal>()
const view = ref('connections')

// function
function show() {
  if (modal.value) {
    modal.value.show()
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