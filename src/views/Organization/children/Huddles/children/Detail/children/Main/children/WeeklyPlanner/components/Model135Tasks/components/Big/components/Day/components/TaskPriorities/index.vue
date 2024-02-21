<template>
  <div>
    <Draggable :style="{ minHeight: minHeight + 'px' }" class="draggable-list px-3 pt-3 pb-1 h-100" hideHandle
      :class="isDragging ? 'is-dragging' : ''" handle=".grab-this" @start="setDraggingPriority(true)"
      @end="setDraggingPriority(false)" :list="taskPriorities" @sorted="handleSorted" item-identifier="task_priority_id"
      :sort="!isFinalized" :group="sortGroup">
      <template v-slot:body="item">
        <VTaskPriority @edit="handleEdit" :class="item.item.has_catch_up ? '' : 'grab-this'" :taskPriority="item.item" />
      </template>

    </Draggable>
    <EditModal ref="editModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';
import { utcToZonedTime } from 'date-fns-tz';
import { format, parseISO, startOfDay } from 'date-fns';

// composables
import useTimezone from '@/composables/utils/useTimezone';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';
import type { TaskPriority } from '@/types/Task/TaskPriority';
import type { Task } from '@/types/Task/Task';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';
import { sessionStore } from '@/stores/session/session';
import { taskStore } from '@/stores/task/task';

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import VTaskPriority from './components/TaskPriority/index.vue'
import EditModal from '../../../../../../../Backlog/components/Day/components/EditModal/index.vue'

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
  },
  taskPriorities: {
    type: Array as PropType<TaskPriority[]>,
    default: () => []
  },
  taskPriorityHistoryId: {
    type: Number,
  },
  isFinalized: {
    type: Boolean,
  },
  sort: {
    type: Number,
    default: 1
  },
  minHeight: {
    type: String,
    string: '66'
  },
})

// refs
const editModal = ref<InstanceType<typeof EditModal>>()

// computed
const isDragging = computed(() => taskPriorityStore().isDragging)
const sortGroup = computed(() => {
  if (props.isFinalized) {
    return { name: 'task-priorities', pull: 'clone', put: false }
  }
  return 'task-priorities'
})

// functions
function setDraggingPriority(bool: boolean) {
  taskPriorityStore().setIsDragging(bool)
  if (props.isFinalized) {
    taskPriorityStore().setIsDraggingCatchUp(bool)
  }
}
function handleSorted(data: TaskPriority[]) {
  const sort_data = data.map((i, index) => {
    let item: any

    /** check if not from back log */
    if (i.task_priority_id) {
      item = {
        task_priority_id: i.task_priority_id,
        priority_date: format(props.date, 'yyyy-MM-dd'),
        order: index,
        priority: props.priority,
        huddle_id: props.huddle.huddle_id
      }

      /**
       * Check if the task priority is from a past date
       */
      if (checkIfTaskPriorityIsFromPastDate(i)) {
        item.task_priority_id = i.task_priority_id

        /**Update task priority to have a catch up */
        taskPriorityStore().insert({
          task_priority_id: item.task_priority_id,
          has_catch_up: true
        })
      } else {
        /** Update task priority  */
        taskPriorityStore().insert(item)
      }
    } else {
      item = {
        task_id: i.task_id,
        user_id: sessionStore().meta?.current_user_id,
        task_priority_id: new Date().getTime() + '-temporary',
        priority_date: format(props.date, 'yyyy-MM-dd'),
        priority: props.priority,
        create_new: true,
        order: index,
        huddle_id: props.huddle.huddle_id,
      }

      /** Update task priority  */
      taskStore().insert({
        task_id: i.task_id,
        priority: props.priority
      })
      /** Insert Temporary Task Priority */
      taskPriorityStore().insert(item)
    }

    return item
  })

  taskPriorityStore().setIsWeeklyPlannerBusy(true)
  taskPriorityStore().sort({ sort_data })
    .then(() => {
      taskPriorityStore().setIsWeeklyPlannerBusy(false)

      // remove temporary entries
      sort_data.forEach(i => {
        if (i.create_new) {
          taskPriorityStore().remove(i)
        }
      })
    })
}
function handleEdit(data: Task) {
  editModal.value?.show(data)
}
function checkIfTaskPriorityIsFromPastDate(data: TaskPriority) {
  var date = parseISO(data.priority_date)

  return date.getTime() < startOfDay(utcToZonedTime(new Date, useTimezone().getCurrentOrganizationTimezone())).getTime()
}
</script>
<style lang="scss" scoped>
.draggable-list {
  position: relative;
  min-height: 66px;

  &.is-dragging {
    z-index: 2;
  }
}
</style>