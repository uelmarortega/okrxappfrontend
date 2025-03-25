<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded">
      <div class="flex items-center border-b px-4 py-4">
        <p class="font-bold">
          Edit Task
        </p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div class="relative p-4">
        <div>
          <div class="text-[.875rem] leading-normal text-gray-600 font-normal mb-1">Task Tile</div>
          <FormInput inputClass="text-sm" :form="form" field="title" placeholder="Task Title" />
        </div>
      </div>
      <div class="flex mt-5 p-3 border-t">
        <div class="ml-auto">
          <button class="mr-5" @click="hide">Cancel</button>
          <Button :disabled="form.busy" @click="submit" variant="primary">
            <div class="flex items-center">
              <Spinner color="purple" v-if="form.busy" class="mr-2" />
              Submit
            </div>
          </Button>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { Task } from '@/types/Task/Task';

// stores
import { taskStore } from '@/stores/task/task';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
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
    form.value.title = props.task.title
    modal.value.show()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}
function submit() {
  taskStore().patch(props.task.task_id, form.value, null, true)

  hide()
}

defineExpose({
  show,
  hide
})
</script>
