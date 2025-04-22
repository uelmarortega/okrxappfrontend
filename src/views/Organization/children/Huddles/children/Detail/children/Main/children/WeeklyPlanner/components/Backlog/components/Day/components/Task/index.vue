<template>
  <button class="btn w-full task-priority border-b flex items-center rounded dark:border-b-gray-600" :style="[
    task?.color ? `bg-[#${task.color}]` : 'bg-white dark:bg-black-600',
    color ? `text-[#${color}]` : 'bg-red-500'
  ]
    ">
    <div class="mr-2">
      <DoneBtn ref="doneBtn" :task="task" :isDone="isDone" :color="color" />
    </div>
    <div @click="$emit('edit', task)" class="relative flex-1">
      <div class="task-title text-ellipsis overflow-hidden whitespace-nowrap absolute translate-y-[-50%] w-full dark:text-white"
        :class="isDone ? 'done' : ''">
        {{ task.title }}
      </div>
    </div>

    <Options @edit="$emit('edit', task)" @done="done" class="options" :task="task" :isDone="isDone" :huddle="huddle" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';
import fontColorContrast from 'font-color-contrast'

// enums
import TaskStatus from '@/enum/modules/task/TaskStatus';

// custom types
import type { Task } from '@/types/Task/Task';
import type { Huddle } from '@/types/Huddle/Huddle';

// relative components
import DoneBtn from './components/DoneBtn.vue'
import Options from './components/Options/index.vue'

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true,
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
})

// state
const doneBtn = ref<InstanceType<typeof DoneBtn>>()

// computed
const isDone = computed(() => {
  return props.task.status == TaskStatus.Done || props.task.status == TaskStatus.Completed
})
const color = computed(() => fontColorContrast(props.task.color || 'white'))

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

  &:hover {
    box-shadow: 0 0.125rem 0.25rem 0 rgb(11 21 62 / 20%);
  }

  .task-title {
    text-align: left;

    &.done {
      text-decoration: line-through;
    }
  }

  .options {
    display: none;
  }

  &:hover {
    .options {
      display: block;
    }
  }
}
</style>