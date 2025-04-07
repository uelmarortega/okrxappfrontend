<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[800px] dark:bg-black-700">
      <div class="flex items-center border-b dark:border-b-gray-600 px-4 py-4">
        <p class="text-gray-900 uppercase dark:text-white">{{ kpi?.objective_statement }} |

          <span class="capitalize dark:text-white">
            <Fa :icon="['fas', 'list']" class="dark:text-black-400" />
            Activities
          </span>
        </p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>

      <div class="mb-3 min-h-[450px] p-4 py-6 border-b dark:border-b-gray-600">
        <div class="mx-auto">
          <ActivityLogs :subjectType="Model.Okrx" :subjectId="kpi.okrx_id" class="max-h-[400px]"
            :moduleType="Model.Kpi" />
        </div>
      </div>

      <div class="flex items-center justify-between pb-3 px-4">
        <div class="ml-auto">
          <div>
            <button @click="hide" class="p-2 text-gray-500 hover:text-gray-700">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// enums
import Model from '@/enum/modules/Model'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import ActivityLogs from '@/components/atomic-design/molecules/ActivityLogs/index.vue'

// type
import type { Okrx } from '@/types/Okrx/Okrx'

defineProps({
  kpi: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const modal: any = ref(null)

function show() {
  modal.value.show()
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