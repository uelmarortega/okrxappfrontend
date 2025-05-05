<template>
  <div>
    <div>
      <p class="text-sm text-gray-600 dark:text-black-400">Frequency</p>
      <Dropdown dontCloseOnContentClick align="right">
        <template #trigger>
          <div class="flex py-1">
            <div class="cursor-pointer flex">
              <!-- @vue-ignore -->
              <div class="border border-blue-700 hover:bg-blue-700 hover:text-white  rounded-md flex items-center dark:border-gray-600 dark:hover:bg-black-600">
                <div class="p-1 capitalize text-sm dark:text-white">
                  {{ frequency }}
                </div>
              
                <div class="w-full h-full bg-blue-700 text-white p-1 dark:text-black-400 dark:hover:text-white dark:bg-black-700">
                  <Fa :icon="['fal', 'chevron-down']" class="b cursor-pointer" />
                </div>
                
              </div>
            </div>
          </div>
        </template>
        <template #content>
          <div class="py-2 dark:text-black-400">
              <button class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left" @click="setFrequency('weekly')" :class="{'pointer-events-none text-gray-600': task?.frequency === 'weekly'}">
                <p>Weekly</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left" @click="setFrequency('fortnightly')" :class="{'pointer-events-none text-gray-600': task?.frequency === 'fortnightly'}">
                <p>Fortnightly</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left" @click="setFrequency('monthly')"  :class="{'pointer-events-none text-gray-600': task?.frequency === 'monthly'}" >
                <p>Monthly</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left" @click="setFrequency('quarterly')" :class="{'pointer-events-none text-gray-600': task?.frequency === 'quarterly'}" >
                <p>Quarterly</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left" @click="setFrequency('half-yearly')" :class="{'pointer-events-none text-gray-600': task?.frequency === 'half-yearly'}">
                <p>Half-Yearly</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left" @click="setFrequency('annually')" :class="{'pointer-events-none text-gray-600': task?.frequency === 'annually'}">
                <p>Annually</p>
              </button>
              <button class="flex py-1 hover:bg-gray-200 px-8 dark:hover:bg-black-700 dark:hover:text-white w-full text-left" @click="setFrequency('adhoc')" :class="{'pointer-events-none text-gray-600': task?.frequency === 'adhoc'}">
                <p>AdHoc</p>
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
  frequency: null
}))

const task = computed(() =>
  taskStore().entries.find((i: Task) => i.task_id === props.taskPriority.task_id)
)

const frequency = computed(() => {
  if(task.value?.frequency){
    switch(task.value.frequency) {
      case 'half-yearly':
        return 'Half-Yearly';
      case 'adhoc':
        return 'AdHoc'
      default:
        return task.value.frequency;
      }
  }else{
    return "N/A"
  }
})

function setFrequency(frequency: string){
  if (task.value)
    form.value.frequency = frequency
    taskStore().patch(task.value!.task_id, form.value, null, true).then(() => {
      useToast().success('Task has been updated successfully.',{position: 'top-right'})
    })
}
</script>