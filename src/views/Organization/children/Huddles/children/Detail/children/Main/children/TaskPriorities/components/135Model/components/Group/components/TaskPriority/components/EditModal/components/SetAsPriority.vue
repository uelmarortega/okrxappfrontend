<template>
  <div v-if="task?.priority">
    <div>
      <p class="text-sm text-gray-600 dark:text-black-400">Set as Priority</p>
      <Dropdown dontCloseOnContentClick align="left">
        <template #trigger>
          <div class="flex py-1">
            <div class="cursor-pointer flex w-[150px]">
              <!-- @vue-ignore -->
              <div class="bg-gray-100 rounded-md flex hover:bg-gray-400 w-full dark:bg-black-600">
                <div class="p-1 text-sm w-full">
                  <div v-if="task.priority === null" class="flex items-center px-1 dark:text-white" >- </div>
                  <div v-else-if="task.priority === 'top-3'" class="flex items-center px-1 dark:text-white">
                    <Fa :icon="['fal', 'flag']" class="mr-2 w-[12px] h-[12px] text-red-600" /><b>Top 3 Task</b></div>
                  <div v-else-if="task.priority === '1-big'" class="flex items-center px-1 dark:text-white">
                    <img src="@/assets/images/tasks/1-big.png"  class="mr-2 w-[12px] h-[12px]"/><b>Big Task</b></div>
                  <div v-else-if="task.priority === '3-medium'" class="flex items-center px-1 dark:text-white">
                    <img src="@/assets/images/tasks/3-medium.png" class="mr-2 w-[12px] h-[12px]"/><b>Medium Task</b></div>
                  <div v-else-if="task.priority === '5-small'" class="flex items-center px-1 dark:text-white">
                    <img src="@/assets/images/tasks/5-small.png"  class="mr-2 w-[12px] h-[12px]"/><b>Small Task</b></div>
                </div>
                <div class=" h-full p-1 w-[25px] ">
                  <Fa :icon="['fal', 'chevron-down']" class="b cursor-pointer dark:text-black-400 dark:hover:text-white" />
                </div>
              </div>
              
            </div>
          </div>
        </template>
        <template #content>
          <button class="py-3 px-2 hover:bg-gray-200 cursor-pointer dark:hover:bg-black-700 dark:text-white w-full text-left"  @click="moveDate">
              <div class="w-[600px]">
                <span>Move Task to Specific Date</span>
              </div>
          </button>
        </template>
      </Dropdown>
    </div>
    <MoveToSpecificDate :taskPriority="taskPriority" ref="moveToSpecificDate" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref } from 'vue'
// types
import type { TaskPriority } from '@/types/Task/TaskPriority';
// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import MoveToSpecificDate from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/Group/components/TaskPriority/components/Options/components/MoveToSpecificDate.vue'
//store
import { taskStore } from '@/stores/task/task'

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  }
})

// state
const moveToSpecificDate: any = ref(null)

// methods
function moveDate() {
  if (moveToSpecificDate.value) {
    moveToSpecificDate.value.show()
  }
}

const task = computed(() =>
  taskStore().entries.find((i: any) => i.task_id === props.taskPriority.task_id)
)
</script>