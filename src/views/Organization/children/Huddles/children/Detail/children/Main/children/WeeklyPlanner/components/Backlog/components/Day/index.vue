<template>
  <div class="day flex flex-col">
    <Create ref="createInput" class="px-3 pt-3" :date="date" :huddle="huddle" :order="order" />
    <Draggable class="draggable-list px-3 pt-3 pb-1 flex-1" hideHandle handle=".grab-this"
      @start="setDraggingPriority(true)" @end="setDraggingPriority(false)" :list="tasks" @sorted="handleSort"
      item-identifier="task_id" :group="group">
      <template v-slot:body="item">
        <Task @edit="handleEdit" class="grab-this" :task="item.item" :huddle="huddle" />
      </template>
    </Draggable>
    <EditModal ref="editModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'; 
import { format, isSameDay, parseISO } from 'date-fns';

// stores
import { taskStore } from '@/stores/task/task';
import { sessionStore } from '@/stores/session/session';
import { taskPriorityStore } from '@/stores/task/task_priority';

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// relative components
import Create from './components/Create.vue'
import Task from './components/Task/index.vue'
import EditModal from './components/EditModal/index.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true,
  },
  date: {
    type: Date,
    required: true
  },
})

// computed
const tasks = computed(() => taskStore().entries.filter(i => i.assigned_user_id == sessionStore().meta?.current_user_id && isSameDay(parseISO(i.start_date), props.date) && i.priority == null)
  .sort((a, b) => a.order - b.order))
const isDraggingCatchup = computed(() => taskPriorityStore().isDraggingCatchUp)
const group = computed(() => !isDraggingCatchup.value ? 'task-priorities' : 'tasks')
const order = computed(() => tasks.value.length == 0 ? 1 : tasks.value[0].order - 1)

// refs
const editModal = ref<InstanceType <typeof EditModal>>()
const createInput = ref<InstanceType <typeof Create>>()

// functions
function setDraggingPriority(bool: boolean) {
  taskPriorityStore().setIsDragging(bool)
}
function handleSort(data: any[]) {
  var sort_data = data.map((task, index) => {
    if (task.task_priority_id) {
      // remove task priority
      taskPriorityStore().delete(task.task_priority_id)
    }

    return {
      task_id: task.task_id,
      sort: index + 1,
      start_date: format(props.date, 'yyyy-MM-dd'),
      priority: null
    }
  })
  
  taskStore().sort({ 
    sort_data
   })
}
function handleEdit(data: any) {
  editModal.value?.show(data)
}
function focusInput() {
  createInput.value?.focus()
}

defineExpose({
  focusInput
})
</script>
<style lang="scss" scoped>
.day {
  flex: 1;
  min-height: 250px;
}
</style>