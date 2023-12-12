<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded">
      <div class="flex items-center border-b px-4 py-4">
        <p class="font-bold">
          Edit Task Priority
        </p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div class="min-h-[500px] relative">
        <div>
          <FormInput inputClass="text-sm" :form="form" field="title" placeholder="Task Title" />
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// types
import type { TaskPriority } from '@/types/Task/TaskPriority';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  }
})

// state
const modal = ref<typeof Modal>()
const form = ref<Form>(new Form({
  title: null
}))

// methods
function show() {
  if (modal.value) {
    form.value.title = 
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
