<template>
  <div class="bg-[#f6ebe4] rounded hover:shadow-sm p-2 dark:bg-black-800/50">
    <div class="flex">
      <div class="mr-2">
        <RoadBlock />
      </div>
      <div class="grow dark:text-white" @click="editTask">
        {{ task?.title }}
      </div>
      <div>
        <Options :task-link="taskLink" />
      </div>
    </div>
    <div v-if="task" class="flex mt-2">
      <Status class="mr-2" :task="task" />
      <Assignee class="ml-auto" :task="task" />
    </div>
    <EditModal ref="editModal" :task="task" v-if="task" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, ref } from 'vue';

// custom types
import { taskStore } from '@/stores/task/task';
import type { TaskLink } from '@/types/Task/TaskLink';

// common components
import RoadBlock from '@/components/atomic-design/atoms/icons/task/RoadBlock.vue';

// relative components
import Options from './components/Options.vue'
import Assignee from './components/Assignee.vue'
import Status from './components/Status.vue'
import EditModal from './components/EditModal.vue'

const props = defineProps({
  taskLink: {
    type: Object as PropType<TaskLink>,
    required: true
  }
})

// state
const editModal = ref<InstanceType<typeof EditModal>>()

// computed
const task = computed(() => taskStore().entries.find(i => i.task_id === props.taskLink.linked_task_id))

// functions
function editTask() {
  editModal.value?.show()
}
</script>