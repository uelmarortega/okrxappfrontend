<template>
  <div class="day relative">
    <TaskPriorities minHeight="159" :huddle="huddle" :date="date" :priority="priority" :taskPriorities="taskPriorities"
      :isFinalized="isReadonly" />

    <div class="create-task-priority  px-3">
      <Create @created="handleCreated(index + 1)" v-show="index > taskPriorities.length - 1" ref="createInputs"
        class="mb-4" v-for="(input, index) in missingEntries" :key="index" :date="date" :huddle="huddle"
        :priority="priority" :isReadonly="isReadonly" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, ref, type PropType } from 'vue';
import { isSameDay, parseISO, startOfDay } from 'date-fns';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';
import { sessionStore } from '@/stores/session/session';

// relative components
import Create from '../../../Big/components/Day/components/Create.vue'
import TaskPriorities from '../../../Big/components/Day/components/TaskPriorities/index.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true,
  },
  date: {
    type: Date,
    required: true
  },
  priority: {
    type: String,
    required: true
  },

})

const emits = defineEmits(['focus-to-another-input'])

// refs
const createInputs = ref<InstanceType<typeof Create>[]>([])

// computed
const taskPriorities = computed(() => taskPriorityStore().entries.filter(i => i.huddle_id == props.huddle.huddle_id
  && i.user_id === sessionStore().meta?.current_user_id
  && i.priority === props.priority
  && isSameDay(parseISO(i.priority_date), props.date))
  .sort((a, b) => a.order - b.order))
const isReadonly = computed(() => startOfDay(props.date) < startOfDay(new Date()))
const missingEntries = computed(() => {
  var input = []

  for (var i = 0; i < 3; i++) {
    input.push(i)
  }

  return input
})

// functions 
function focusInput(index: number) {
  if ((index || taskPriorities.value.length) < 3) {
    const component: any = createInputs.value[index || taskPriorities.value.length]
    component?.focus()
  } else {
    emits('focus-to-another-input', props.date)
  }
}
function handleCreated(index: number) {
  nextTick(() => {
    focusInput(index)
  })
}

defineExpose({
  focusInput
})
</script>
<style lang="scss" scoped>
.create-task-priority {
  position: absolute;
  width: 100%;
  z-index: 0;
  bottom: 0;
}

.draggable-list {
  position: relative;
  min-height: 159px;

  &.is-dragging {
    z-index: 2;
  }
}

.day {
  flex: 1;
}
</style>