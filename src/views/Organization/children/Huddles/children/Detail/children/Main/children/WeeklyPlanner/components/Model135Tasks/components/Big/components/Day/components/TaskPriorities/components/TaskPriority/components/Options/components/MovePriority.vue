<template>
  <Popper disableTeleport ref="popper" trigger="click-to-toggle" placement="right-start"
    :popperProps="{ class: 'shadow-lg rounded z-20 no-arrow' }">
    <template #trigger>
      <list-group-item class="dark:hover:!bg-gray-700">
        <template #prefix>
          <Fa :icon="['fal', 'arrow-turn-down-right']"></Fa>
        </template>
        Move Priority
        <div class="ml-auto">
          <Fa :icon="['fal', 'chevron-right']"/>
        </div>
      </list-group-item>
    </template>
    <template #default>
      <div>
        <list-group class="dark:!bg-black-700">
          <list-group-item @click="movePriority(EnumTaskPriority.OneBig)" :disabled="taskPriority.priority === EnumTaskPriority.OneBig" class="dark:hover:!bg-gray-700">
            <template #prefix>
              <Icon1Big />
            </template>
            <div class="flex grow">
              1 big thing

              <div v-if="taskPriority.priority === EnumTaskPriority.OneBig" class="ml-auto text-primary">
                <Fa :icon="['fal', 'check']" />
              </div>
            </div>
          </list-group-item>
          <list-group-item @click="movePriority(EnumTaskPriority.ThreeMedium)" :disabled="taskPriority.priority === EnumTaskPriority.ThreeMedium" class="dark:hover:!bg-gray-700">
            <template #prefix>
              <Icon3Medium />
            </template>
            <div class="flex grow">
              3 medium things

              <div v-if="taskPriority.priority === EnumTaskPriority.ThreeMedium" class="ml-auto text-primary">
                <Fa :icon="['fal', 'check']" />
              </div>
            </div>
          </list-group-item>
          <list-group-item @click="movePriority(EnumTaskPriority.FiveSmall)" :disabled="taskPriority.priority === EnumTaskPriority.FiveSmall" class="dark:hover:!bg-gray-700">
            <template #prefix>
              <Icon5Small />
            </template>
            <div class="flex grow">
              5 small things

              <div v-if="taskPriority.priority === EnumTaskPriority.FiveSmall" class="ml-auto text-primary">
                <Fa :icon="['fal', 'check']" />
              </div>
            </div>
          </list-group-item>
          <div class="border-t dark:border-t-gray-600"></div>
          <list-group-item @click="movePriority('backlog')" class="dark:hover:!bg-gray-700">
            <template #prefix>
              <Fa :icon="['fal', 'list']"></Fa>
            </template>
            Backlog
          </list-group-item>
        </list-group>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { ListGroup, ListGroupItem } from 'flowbite-vue'
import type { PropType } from 'vue';

// custom types
import type { TaskPriority } from '@/types/Task/TaskPriority';

// enums
import EnumTaskPriority from '@/enum/modules/task/TaskPriority';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import Icon1Big from '@/components/atomic-design/atoms/icons/task/1big.vue'
import Icon3Medium from '@/components/atomic-design/atoms/icons/task/3medium.vue'
import Icon5Small from '@/components/atomic-design/atoms/icons/task/5small.vue'
import { taskPriorityStore } from '@/stores/task/task_priority';
import { taskStore } from '@/stores/task/task';


const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  },
})

// function
function movePriority(priority: any) {
  if (priority === 'backlog') {
    // change start_date of the task
    var form = new Form({
      start_date: props.taskPriority.priority_date,
      priority: null,
      status: props.taskPriority.status,
    })

    taskStore().patch(props.taskPriority.task_id, form, null, true)

    taskPriorityStore().delete(props.taskPriority.task_priority_id, null, null, true)

    toast.success('Task Priority moved to backlog', {
      position: 'top-right',
    })
  } else {
    taskPriorityStore().patch(props.taskPriority.task_priority_id, new Form({
      priority,
    }))
    toast.success(`Task Priority moved to ${priority} task`, {
      position: 'top-right',
    })
  }
}
</script>