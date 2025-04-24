<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b px-4 py-4 dark:border-b-gray-600">
        <p class="font-bold dark:text-white">
          Edit Task Priority
        </p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
      </div>
      <div class="relative p-4">
        <div>
          <div class="text-[.875rem] leading-normal text-gray-600 font-normal mb-1 dark:text-black-400">Task Tile</div>
          <FormInput @enter="submit" inputClass="text-sm" :form="form" field="title" placeholder="Task Title" />
        </div>
      </div>
      <div class="flex mt-5 p-3 border-t dark:border-t-gray-600">
        <div class="ml-auto">
          <button class="mr-5 dark:text-black-400" @click="hide">Cancel</button>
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
import { ref, type PropType, computed } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { TaskPriority } from '@/types/Task/TaskPriority';

// stores
import { taskStore } from '@/stores/task/task';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

const props = defineProps({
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

// computed
const task = computed(() => taskStore().entries.find(i => i.task_id === props.taskPriority.task_id))

// methods
function show() {
  if (modal.value) {
    form.value.title = task.value?.title
    modal.value.show()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}
function submit() {
  if (task.value)
    taskStore().patch(task.value?.task_id, form.value, null, true)

  hide()
}

defineExpose({
  show,
  hide
})
</script>
