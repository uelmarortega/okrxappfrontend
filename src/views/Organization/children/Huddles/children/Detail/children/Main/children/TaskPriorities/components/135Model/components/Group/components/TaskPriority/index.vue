<template>
  <div class="rounded border bg-white min-h-[50px] p-2 dark:bg-black-900 dark:border-gray-600" :class="{
    'opacity-80': taskPriority.has_catch_up,
    'handle cursor-grab active:cursor-grabbing': !taskPriority.has_catch_up
  }">
    <div v-if="task" class="flex mb-3 items-start">
      <div class="grow">
        <div class="flex">
          <div v-if="task.type == 'power-move'" class="mr-2" v-tippy="'Power Move'">
            <PowerMove class="warning relative" height="20" />
          </div>
          <div v-if="task.type == 'road-block'" class="mr-2" v-tippy="'Road Block'">
            <RoadBlockIcon class="warning relative" height="20" />
          </div>
          <div class="cursor-pointer dark:text-white" @click="editTask">
            <div v-if="task.title">{{ task.title }}</div>
            <div v-else class="text-white">Untitled Task</div>
          </div>
        </div>
        <!-- if task type is power-move display brainstorms -->
        <div v-if="task.type == 'power-move'">
          <PowerMoves :taskPriority="taskPriority" />
        </div>
        <!-- @vue-ignore -->
        <div v-if="taskPriority.is_suggesting_scoreboards">
          <MatchScoreboard :task="task" :task-priority="taskPriority" closeable />
        </div>
      </div>
      <Options :taskPriority="taskPriority" @edit="editTask" :firstDateInWeek="firstDateInWeek" />
    </div>
    <div class="flex items-center">
      <DueDate :taskPriority="taskPriority" :lastDateInWeek="lastDateInWeek" />
      <RoadblocksCount class="ml-3" v-if="task" :task="task" />
      <Priority :taskPriority="taskPriority" />
      <Status :taskPriority="taskPriority" />
      <Assignee :taskPriority="taskPriority" class="ml-2" isTaskPreview />
    </div>
    <EditModal ref="editModal" :task-priority="taskPriority" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { TaskPriority } from '@/types/Task/TaskPriority'

// store
import { taskStore } from '@/stores/task/task'

// common components
import PowerMove from '@/components/atomic-design/atoms/icons/huddle/PowerMove.vue'
import RoadBlockIcon from '@/components/atomic-design/atoms/icons/task/RoadBlock.vue'

// relative components
import Options from './components/Options/index.vue'
import DueDate from './components/DueDate.vue'
import Status from './components/Status.vue'
import Priority from './components/Priority.vue'
import PowerMoves from './components/PowerMoves/index.vue'
import EditModal from './components/EditModal/index.vue'
import RoadblocksCount from './components/RoadblocksCount.vue'
import MatchScoreboard from './components/MatchScoreboard.vue'
import Assignee from './components/EditModal/components/Assignee/index.vue'

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  },
  firstDateInWeek: {
    type: String,
  },
  lastDateInWeek: {
    type: String,
  },
})

// state
const editModal = ref<InstanceType<typeof EditModal>>()

// computed
const task = computed(() =>
  taskStore().entries.find((i: any) => i.task_id === props.taskPriority.task_id)
)

// functions
function editTask() {
  editModal.value?.show()
}
</script>
