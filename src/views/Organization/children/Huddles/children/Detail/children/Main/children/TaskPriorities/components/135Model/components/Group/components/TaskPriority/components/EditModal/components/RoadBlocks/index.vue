<template>
   <div class="p-5">
    <div class="flex items-center justify-between pb-3">
      <div class="flex">
        <img src="/images/task/icon-roadblock.svg" class="w-4 h-4 mr-2" />
        <div class="text-[14px] font-bold dark:text-black-400">Road Blocks / Clear-a-Path</div>
      </div>
      <div v-if="taskLinks.length > 0" class="text-gray-500 dark:text-black-400">
        {{taskLinks.length}} tasks
      </div>

    </div>
    <div class="px-5">
      <VTaskLink class="mb-3" v-for="task_link in taskLinks" :key="task_link.task_link_id" :task-link="task_link" />
    </div>
    <div class="pt-4 px-4">
        <Button v-if="!showTaskClearAPath" @click="showTaskClearAPath = true" class=" text-primary dark:text-white dark:bg-primary" color="blue" outline><Fa :icon="['fal', 'plus']" /> Add</Button>
        <CreateClearAPath :task="task!" v-else @cancel="showTaskClearAPath = false"/>
    </div>
   </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, computed } from 'vue';
import { Button } from 'flowbite-vue'
//type
import type { TaskPriority } from '@/types/Task/TaskPriority';
import type { Task } from '@/types/Task/Task';
//related components
import CreateClearAPath from './components/Create.vue';
import VTaskLink from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/ClearAPath/components/TaskLink/index.vue'
//store
import { taskLinkStore } from '@/stores/task/task_link';
import { taskStore } from '@/stores/task/task';



const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  }
})

const task = computed(() =>   taskStore().entries.find((i: Task) => i.task_id === props.taskPriority.task_id))

const showTaskClearAPath = ref(false)

const taskLinks = computed(() => taskLinkStore().entries.filter(task_link => task_link.task_id=== props.taskPriority.task_id))

</script>