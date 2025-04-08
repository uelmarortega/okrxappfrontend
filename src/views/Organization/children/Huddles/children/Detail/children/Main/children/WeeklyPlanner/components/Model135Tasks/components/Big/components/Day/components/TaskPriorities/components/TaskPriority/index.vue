<template>
  <button ref="btn"
    :class="[
      taskPriority.has_catch_up ? 'has-catch-up' : '',
      task?.color ? task.color : 'bg-white dark:bg-black-600',
      color ? color : ''
    ]"
    class="rounded task-priority border-b dark:border-b-gray-600 flex w-full items-center"
  >
    <div v-if="!taskPriority.has_catch_up" class="mr-2">
      <DoneBtn ref="doneBtn" :taskPriority="taskPriority" :isDone="isDone" :hasCatchUp="taskPriority.has_catch_up" :color="color" />
    </div>
    <div @click="$emit('edit', task)" class="relative flex-1">
      <div class="task-title text-ellipsis overflow-hidden whitespace-nowrap absolute translate-y-[-50%] w-full dark:text-white" :class="isDone ? 'done' : ''">
        {{ task?.title }}
      </div>
    </div>
    <Options @edit="$emit('edit', task)" @done="done" class="options" :taskPriority="taskPriority" :isDone="isDone"
      :hasCatchUp="taskPriority.has_catch_up" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';
import fontColorContrast from 'font-color-contrast'

// types
import type { TaskPriority } from '@/types/Task/TaskPriority';

// enums
import TaskStatus from '@/enum/modules/task/TaskStatus';

// stores
import { taskStore } from '@/stores/task/task';

// relative components
import DoneBtn from './components/DoneBtn.vue';
import Options from './components/Options/index.vue';

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  }
})

// state
const doneBtn = ref<InstanceType<typeof DoneBtn>>()

// computed
const task = computed(() => taskStore().entries.find(i => i.task_id === props.taskPriority.task_id));
const isDone = computed(() => {
  // check if taskPriorityHistory is done
  return props.taskPriority.status == TaskStatus.Done || props.taskPriority.status == TaskStatus.Completed
})
const color = computed(() => fontColorContrast(task.value?.color || 'white'))

// functions
function done() {
  doneBtn.value?.done()
}
</script>
<style lang="scss" scoped>
.task-priority {
  padding: 5px 10px;
  position: relative;
  min-height: 38px;

  .task-title {
    width: 100%;
    text-align: left;

    &.done {
      text-decoration: line-through;
    }
  }

  .options {
    display: none;
  }

  &.has-catch-up {
    opacity: 0.6;
  }

  &:hover {
    .options {
      display: block;
    }
  }
}
</style>