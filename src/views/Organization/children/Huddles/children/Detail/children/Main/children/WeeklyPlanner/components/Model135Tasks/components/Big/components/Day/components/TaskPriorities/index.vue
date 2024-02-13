<template>
  <div>
    <draggable-list :style="{ minHeight: minHeight + 'px' }" class="draggable-list px-3 pt-3 pb-1 h-100" hideHandle
      :class="isDragging ? 'is-dragging' : ''" handle=".grab-this" @start="setDraggingPriority(true)"
      @end="setDraggingPriority(false)" :list="taskPriorities" @sorted="handleSorted" item-identifier="task_priority_id"
      :sort="!dateHasPassed" :group="priorityGroup">
      <template v-slot:body="item">
        <TaskPriority @edit="handleEdit" :class="item.has_catch_up ? '' : 'grab-this'" :taskPriority="item" />
      </template>

    </draggable-list>
    <EditModal ref="EditModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';
import type { TaskPriority } from '@/types/Task/TaskPriority';
import { taskPriorityStore } from '@/stores/task/task_priority';
import { format } from 'date-fns';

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

// state
const form = ref(new Form({
  task_priorities: [],
  huddle_id: null,
  priority: null
}))

// computed
const isDragging = computed(() => false)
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
  var sort_data = data.map((i, index) => {

    /** check if from back log */
    if (i.task_priority_id) {
      var item = {
        task_priority_id: i.task_priority_id,
        priority_date: format(props.date, 'yyyy-MM-dd'),
        order: index,
        priority: props.priority,
      }

      /**
       * Check if the task priority is from a past date
       */
      if (this.checkIfTaskPriorityIsFromPastDate(i)) {
        item.task_priority_id = new Date().getTime() + '-temporary'
        item.original_task_priority_id = i.task_priority_id
        item.create_new = true

        /**Update task priority to have a catch up */
        this.$store.commit('task_priorities/INSERT_ITEM', {
          task_priority: {
            task_priority_id: i.task_priority_id,
            has_catch_up: true
          }
        })
      }

      if (this.date.getTime() != parseISO(i.priority_date).getTime()) {
        item.is_from_another_date = true
      }
    } else {
      var item = {
        task_id: i.task_id,
        user_id: this.currentHuddleUser.user_id,
        task_priority_id: new Date().getTime() + '-temporary',
        priority_date: format(this.date, 'yyyy-MM-dd'),
        task_priority_history_id: temporary_history_id || this.taskPriorityHistoryId,
        sort: index + this.sort,
        priority: this.priority,
        is_from_backlog: true,
        create_new: true
      }

      this.$store.commit('tasks/INSERT_ITEM', {
        task: {
          task_id: i.task_id,
          priority: this.priority
        }
      })
    }

    return item
  })

  this.form.task_priorities = sort_data
  this.form.huddle_id = this.huddle.huddle_id
  this.form.priority_date = format(this.date, 'yyyy-MM-dd')
  this.form.priority = this.priority

  this.$store.commit('task_priorities/SET_BUSY', {
    is_busy: true
  })

  this.$store.dispatch('task_priorities/sort', {
    form: this.form,
    temporary_history_id,
  })
    .then(() => {
      this.$store.commit('task_priorities/SET_BUSY', {
        is_busy: false
      })
    })
},
handleEdit(data) {
  this.$refs.EditModal.open(data)
},
checkIfTaskPriorityIsFromPastDate(data) {
  var date = parseISO(data.priority_date)

  return date.getTime() < startOfDay(utcToZonedTime(new Date, this.huddle.timezone)).getTime()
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