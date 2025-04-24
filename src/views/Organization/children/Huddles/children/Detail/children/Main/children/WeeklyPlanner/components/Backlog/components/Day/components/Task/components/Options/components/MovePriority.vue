<template>
  <Popper ref="popper" trigger="click-to-toggle" placement="right-start"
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
          <list-group-item @click="movePriority(EnumTaskPriority.OneBig)" class="dark:hover:!bg-gray-700">
            <template #prefix>
              <Icon1Big />
            </template>
            <div class="flex grow">
              1 big thing
            </div>
          </list-group-item>
          <list-group-item @click="movePriority(EnumTaskPriority.ThreeMedium)" class="dark:hover:!bg-gray-700">
            <template #prefix>
              <Icon3Medium />
            </template>
            <div class="flex grow">
              3 medium things
            </div>
          </list-group-item>
          <list-group-item @click="movePriority(EnumTaskPriority.FiveSmall)" class="dark:hover:!bg-gray-700">
            <template #prefix>
              <Icon5Small />
            </template>
            <div class="flex grow">
              5 small things
            </div>
          </list-group-item>
          <div class="border-t dark:border-t-gray-600"></div>
          <list-group-item disabled>
            <template #prefix>
              <Fa :icon="['fal', 'list']"></Fa>
            </template>
            <div class="flex grow">
              Backlog
              <div class="ml-auto text-primary">
                <Fa :icon="['fal', 'check']" />
              </div>
            </div>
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
import type { Task } from '@/types/Task/Task';
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';
import { taskStore } from '@/stores/task/task';

// enums
import EnumTaskPriority from '@/enum/modules/task/TaskPriority';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import Icon1Big from '@/components/atomic-design/atoms/icons/task/1big.vue'
import Icon3Medium from '@/components/atomic-design/atoms/icons/task/3medium.vue'
import Icon5Small from '@/components/atomic-design/atoms/icons/task/5small.vue'


const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
})

// function
function movePriority(priority: any) {
  if (priority != 'backlog') {
    var form = new Form({
      task_id: props.task.task_id,
      huddle_id: props.huddle.huddle_id,
      user_id: props.task.assigned_user_id,
      priority: priority,
      priority_date: props.task.start_date,
      order: 0,
      status: props.task.status,
      eager_loads: ['task']
    })

    taskStore().insert({
      task_id: props.task.task_id,
      priority
    })

    taskPriorityStore().post(form)
  }
}
</script>