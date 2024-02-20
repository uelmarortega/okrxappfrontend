<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded">
      <div class="flex px-4 py-4 items-center gap-3" v-if="task">
        <div class="font-bold text-gray-900">
          {{ formattedDate }}
        </div>
        <DoneBtnVue class="ml-auto" v-if="computedTask" :task="computedTask" :taskPriority="taskPriority" />
        <Fa :icon="['fal', 'times']" class="cursor-pointer" @click="hide" />
      </div>
      <div v-if="task" class="p-4">
        <div>
          <Title :task="task" />
        </div>
      </div>
    </div>
  </Modal>
  <!-- <b-modal @shown="handleShown" centered ref="modal" modal-class="scoreboard-detail-modal" size="lg" header-class="border-bottom-0" body-class="p-0" hide-footer>
        <template #modal-header="{ close }">
            <h5 class="modal-title">{{formatedDate}}</h5>
            
            <div v-if="task" class="ml-auto flex align-items-center mr-2">
                <DoneBtn v-b-tooltip.hover :title="`Mark as ${isDone ? 'todo' : 'done'}`" class="mr-3" :isDone="isDone" :task="computedTask" :taskPriority="taskPriority"/>
                <MovePriority v-b-tooltip.hover title="Change Priority" class="mr-3" :task="computedTask" :taskPriority="taskPriority"/>
                <TransferToDate v-b-tooltip.hover title="Move to another date" class="mr-3" :task="computedTask" :taskPriority="taskPriority" />
                <DuplicateBtn v-if="!dateHasPassed" v-b-tooltip.hover title="Duplicate Task" class="mr-3" :task="computedTask" :taskPriority="taskPriority"/>
                <ColorOption v-b-tooltip.hover title="Change Color" class="mr-3" :task="computedTask" :taskPriority="taskPriority"/>
                <Remove @removed="handleRemoved" v-b-tooltip.hover title="Remove Priority" :task="computedTask" :taskPriority="taskPriority"/>
            </div>
            <div>
                <button @click="close" type="button" aria-label="Close" class="close">×</button>
            </div>
        </template>

        <div class="px-3 pb-3" v-if="task">
            <Title ref="Title" :task="task"/>
        </div>
    </b-modal> -->
</template>
<script setup lang="ts">
// npm dependencies
import { format, parseISO, startOfDay } from 'date-fns';
import { utcToZonedTime } from 'date-fns-tz';
import { computed, ref } from 'vue';

// composables
import useTimezone from '@/composables/utils/useTimezone';

// custom types
import type { Task } from '@/types/Task/Task';

// stores
import { taskStore } from '@/stores/task/task';
import { taskPriorityStore } from '@/stores/task/task_priority';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// relative components
import Title from './components/Title.vue'
import DoneBtnVue from './components/DoneBtn.vue';

// computed
const computedTask = computed(() => taskStore().entries.find(i => i.task_id === task.value?.task_id))
const taskPriority = computed(() => taskPriorityStore().entries.find(i => i.task_id === task.value?.task_id && !i.has_catch_up))
const formattedDate = computed(() => {
  if (task.value) {
    return format(parseISO(taskPriority.value?.priority_date || task.value.start_date), 'eeee, dd MMM yyyy')
  }
})
const dateHasPassed = computed(() => {
  if (taskPriority.value) {
    return parseISO(taskPriority.value.priority_date).getTime() < startOfDay(utcToZonedTime(new Date, useTimezone().getCurrentOrganizationTimezone())).getTime()
  }
})

// refs
const modal = ref<InstanceType<typeof Modal>>()
const task = ref<Task | null>(null)

// functions
function show(data: Task) {
  task.value = data
  modal.value?.show()
}
function hide() {
  modal.value?.hide()
}
function handleShown() {
  // this.$refs.Title.focus()
}
function handleRemoved() {
  // this.$refs.modal.hide()
}

defineExpose({
  show,
  hide
})
</script>