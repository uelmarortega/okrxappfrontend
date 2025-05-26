<template>
  <div>
    <div>
      <p class="text-sm text-gray-600 dark:text-black-400">Productivity Level</p>
      <Dropdown align="right">
        <template #trigger>
          <div v-if="task!.type" class="flex py-1">
            <div class="cursor-pointer flex">
              <!-- @vue-ignore -->
              <div class="border border-gray-200 bg-gray-200 rounded-md flex dark:border-gray-600 dark:bg-black-700 dark:text-white">
                <div class="p-1 capitalize hover:bg-slate-400 hover:rounded-l-md text-sm">
                  {{ productivityLevel}}
                </div>
              
                <div class="w-full h-full border-gray-200 text-black p-1 hover:bg-slate-400 hover:rounded-r-md">
                  <Fa :icon="['fal', 'chevron-down']" class="b cursor-pointer" />
                </div>
                
              </div>
            </div>
          </div>
        </template>
        <template #content>
          <div class="py-2 dark:bg-black-600 dark:text-black-400">
              <button class="flex py-1 hover:bg-gray-200 px-6 items-center dark:hover:bg-black-700 dark:hover:text-white w-full text-left" :class="{'pointer-events-none text-gray-600': task?.productivity_level === 0}" @click="submitProductivityLevel(0)">
                <span class="bg-gray-300 px-1 text-sm rounded-sm">Level 0</span>
                <p class="ml-2">Unspecified</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-6 items-center dark:hover:bg-black-700 dark:hover:text-white w-full text-left"  :class="{'pointer-events-none text-gray-600': task?.productivity_level === 1}" @click="submitProductivityLevel(1)">
                <span class="bg-[#6189DA] px-1 text-sm rounded-sm text-white">Level 1</span>
                <p class="ml-2">Result</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-6 items-center dark:hover:bg-black-700 dark:hover:text-white w-full text-left" :class="{'pointer-events-none text-gray-600': task?.productivity_level === 2}" @click="submitProductivityLevel(2)">
                <span class="bg-[#c252f6] px-1 text-sm rounded-sm text-white">Level 2</span>
                <p class="ml-2">Strategic</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-6 items-center dark:hover:bg-black-700 dark:hover:text-white w-full text-left"  :class="{'pointer-events-none text-gray-600': task?.productivity_level === 3}" @click="submitProductivityLevel(3)">
                <span class="bg-[#FA4D95] px-1 text-sm rounded-sm text-white">Level 3</span>
                <p class="ml-2">Repeatable</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-6 items-center dark:hover:bg-black-700 dark:hover:text-white w-full text-left"  :class="{'pointer-events-none text-gray-600': task?.productivity_level === 4}" @click="submitProductivityLevel(4)">
                <span class="bg-[#1A1B1C] px-1 text-sm rounded-sm text-white">Level 4</span>
                <p class="ml-2">Automation</p>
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
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
// types
import type { TaskPriority } from '@/types/Task/TaskPriority';
import type { Task } from '@/types/Task/Task';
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
  productivity_level: null
}))

const task = computed(() =>
  taskStore().entries.find((task: Task) => task.task_id === props.taskPriority.task_id)
)

const productivityLevel = computed(() =>{
  if(task.value?.productivity_level == 0){
    return "Unspecified"
  }else if(task.value?.productivity_level == 1){
    return "Result"
  }else if(task.value?.productivity_level == 2){
    return "Strategic"
  }else if(task.value?.productivity_level == 3){
    return "Repeatable"
  }else {
    return "Automation"
  }
})

function submitProductivityLevel(level: number){
  if (task.value)
    form.value.productivity_level = level
    taskStore().patch(task.value!.task_id, form.value, null, true).then(() => {
      useToast().success('Task has been updated successfully.',{position: 'top-right'})
    })
}
</script>