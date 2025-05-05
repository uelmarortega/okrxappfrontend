<template>
  <div>
    <div>
      <Dropdown align="right">
        <template #trigger>
          <button v-if="task?.type" class="flex py-1">
            <div class="cursor-pointer flex">
              <img
                :id="'1'"
                class="border mr-2 dark:border-gray-600"
                :src="iconImage"
              />
              <!-- @vue-ignore -->
              <Fa :icon="['fal', 'chevron-down']" class="cursor-pointer dark:text-black-400 dark:hover:text-white" />
            </div>
          </button>
        </template>
        <template #content>
          <div class="py-2 dark:text-black-400">
              <p class="text-sm text-gray-600 px-8 mb-2 dark:text-black-400">Task Type</p>
              <button class="flex py-1 hover:bg-gray-200 dark:hover:bg-black-700 dark:text-white px-4 cursor-pointer w-full text-left" @click="updateTaskType('task')">
                <img
                  :id="'2'"
                  class="border mr-2 dark:border-gray-600"
                  src="/images/task/task.svg"
                />
                <p>Task</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 dark:hover:bg-black-700 dark:text-white px-4 cursor-pointer w-full text-left" @click="updateTaskType('power-move')">
                <img
                  :id="'3'"
                  class="border mr-2 dark:border-gray-600"
                  src="/images/task/power-move.svg"
                />
                <p>Power Move</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-4 dark:hover:bg-black-700 dark:text-white cursor-pointer w-full text-left"  @click="updateTaskType('road-block')">
                <img
                  :id="'4'"
                  class="border mr-2 dark:border-gray-600"
                  src="/images/task/road-block.svg"
                />
                <p>Road Block</p>
              </button>
          </div>
        </template>
      </Dropdown>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref } from 'vue'
import Swal from 'sweetalert2'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
// types
import type { TaskPriority } from '@/types/Task/TaskPriority';
// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
//store
import { taskStore } from '@/stores/task/task'

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  }
})

const form = ref<Form>(new Form({
  type: null
}))


const task = computed(() =>
  taskStore().entries.find((i: any) => i.task_id === props.taskPriority.task_id)
)
const iconImage = computed(() => { 
  return `/images/task/${task.value?.type}.svg`
})

function updateTaskType(type: string) {
  form.value.type = type
    if(task.value && task.value.type === 'power-move'){
      Swal.fire({
      text: 'This action will unlink related OKRX Scoreboards.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4D11F6',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: 'Confirm',
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result) => {
      if (result.isConfirmed) {
        taskStore().patch(task.value!.task_id, form.value).then(() => {
          useToast().success('Task has been updated successfully.',{position: 'top-right'})
        })
      }
    })
  }else{
    taskStore().patch(task.value!.task_id, form.value).then(() => {
      useToast().success('Task has been updated successfully.',{position: 'top-right'})
    })
  }
}
</script>