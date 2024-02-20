<template>
  <button class="btn w-full task-priority border-bottom flex items-center"
    :style="{ background: task.color || 'white', color: color }">
    <div class="mr-2">
      <DoneBtn :task="task" :isDone="isDone" />
    </div>
    <div @click="$emit('edit', task)" class="relative flex-1">
      <div class="task-title line-clamp-1" :class="isDone ? 'done' : ''">
        {{ task.title }}
      </div>
    </div>

    <Options @edit="$emit('edit', task)" class="options" :task="task" :isDone="isDone" :huddle="huddle" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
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

// computed
const isDone = computed(() => {
  return props.task.status == TaskStatus.Done || props.task.status == TaskStatus.Completed
})
const color = computed(() => fontColorContrast(props.task.color || 'white'))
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
    width: 100%;
    text-align: left;

    &.done {
      text-decoration: line-through;
    }
  }

  .options {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    opacity: 0;
  }

  &:hover {
    .options {
      opacity: 1;
    }
  }
}
</style>