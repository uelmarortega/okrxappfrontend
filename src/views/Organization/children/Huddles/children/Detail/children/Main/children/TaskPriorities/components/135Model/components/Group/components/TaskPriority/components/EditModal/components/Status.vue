<template>
  <div>
    <div>
      <p class="text-sm text-gray-600 dark:text-black-400">Status</p>
      <Dropdown align="right">
        <template #trigger>
          <div v-if="task!.type" class="flex py-1">
            <div class="cursor-pointer flex">
              <!-- @vue-ignore -->
              <div
                class="w-full border border-black rounded-md flex hover:bg-black hover:text-white dark:border-gray-600"
              >
                <div class="p-1 capitalize text-xs w-full flex items-center dark:text-white">
                  {{ taskStatus?.label }}
                </div>

                <div class="w-[25px] h-full bg-black text-white p-1">
                  <Fa :icon="['fal', 'chevron-down']" class="b cursor-pointer" />
                </div>
              </div>
            </div>
          </div>
        </template>
        <template #content>
          <div class="py-2 dark:bg-black-600 dark:text-black-400">
            <button
              class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left"
              @click="submitStatus('todo')"
            >
              <p>To-Do</p>
            </button>
            <button
              class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left"
              @click="submitStatus('in-progress')"
            >
              <p>In-Progress</p>
            </button>
            <button
              class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left"
              @click="submitStatus('for-review')"
            >
              <p>For Review</p>
            </button>
            <button
              class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left"
              @click="submitStatus('done')"
            >
              <p>Done</p>
            </button>
            <button
              class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left"
              @click="submitStatus('completed')"
            >
              <p>Completed</p>
            </button>
          </div>
        </template>
      </Dropdown>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref, onMounted } from 'vue'
import { useToast } from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-sugar.css'
// types
import type { TaskPriority } from '@/types/Task/TaskPriority'
// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
//store
import { taskStore } from '@/stores/task/task'
import { taskPriorityStore } from '@/stores/task/task_priority'

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    status: null
  })
)

const taskStatuses = ref([
  { label: 'To-do', value: 'todo' },
  { label: 'In-Progress', value: 'in-progress' },
  { label: 'For Review', value: 'for-review' },
  { label: 'Done', value: 'done' },
  { label: 'Today', value: 'today' },
  { label: 'Completed', value: 'completed' },
  { label: 'This-Week', value: 'this-week' }
])

const task = computed(() =>
  taskStore().entries.find((i: any) => i.task_id === props.taskPriority.task_id)
)

const taskStatus = computed(() => {
  taskStatuses.value.find((i: any) => console.log(i.value, task.value?.status))
  return taskStatuses.value.find((i: any) => i.value === props.taskPriority.status)
})

function submitStatus(status: string) {
  if (task.value) form.value.status = status
  taskPriorityStore()
    .patch(props.taskPriority.task_priority_id, form.value, null, true)
    .then(() => {
      useToast().success('Task has been updated successfully.', { position: 'top-right' })
    })
}

onMounted(() => {
  form.value.status = props.taskPriority.status
})
</script>
