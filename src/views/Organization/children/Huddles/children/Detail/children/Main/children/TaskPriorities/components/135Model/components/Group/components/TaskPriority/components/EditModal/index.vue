<template>
  <Modal ref="modal" style="z-index: 30;">
    <div class="w-[1150px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b px-4 py-4 dark:border-b-gray-600">
        <TaskType :taskPriority="taskPriority" class="mr-1" />
        <FormInput inputClass="text-sm p-2 border-none" class="w-full" :form="form" field="title"
          placeholder="Task Title" @change="submit" />
        <Fa :icon="['fal', 'times']" class="ml-2 cursor-pointer font-sans dark:text-black-400 dark:hover:text-white" @click="hide" />
      </div>
      <div class="relative w-full flex">
        <div class="border-b border-r py-4 flex w-1/2 dark:border-b-gray-600 dark:border-r-gray-600">

          <Status :taskPriority="taskPriority" class="pl-6 w-[70%]" />
          <ProductivityLevel :taskPriority="taskPriority" class="pl-2 w-[70%]" />
          <Assignee :taskPriority="taskPriority" class="pl-6 w-[70%]" />
          <Frequency :taskPriority="taskPriority" class="pl-6 w-[70%]" />
        </div>
        <div class="w-1/2 flex pt-5 border-b dark:border-b-gray-600">
          <div class="px-6">
            <div class="text-sm text-gray-600 dark:text-black-400">Date Created</div>
            <div class="text-sm text-gray-800 mt-2 dark:text-white">{{ shortDateFormat }}</div>
          </div>

          <SetAsPriority :taskPriority="taskPriority" />
          <div class="px-6" v-if="task!.priority === null">
            <span class="text-sm text-gray-600 mb-2 dark:text-black-400">Start Date</span>
            <TaskDate :readOnly="task!.priority != null" :taskDate="task!.start_date" :taskStatus="task!.status"
              :isEndDate="false" :initHidden="false" :showYear="true" />
          </div>
          <div class="px-6">
            <span class="text-sm text-gray-600 mb-2 dark:text-black-400">{{ task!.priority == null ? 'End' : 'Due' }} Date</span>
            <div class="flex items-center space-x-1 h-[30px]">
              <TaskDate :readOnly="task!.priority != null" :taskDate="task!.due_date" :taskStatus="task!.status"
                :isEndDate="true" :initHidden="false" :showYear="true" />

              <div class="flex items-center space-x-1" v-if="!isDatePassed">
                <span class="text-gray-500 mt-1">/</span>

                <!-- Display "Set Time" when end_time is null -->
                <div class="mt-1 text-gray-600 text-base hover:text-primary hover:font-medium cursor-pointer dark:text-black-400"
                  @click="setTime" v-if="formDueDateTime.end_time == null && !isSetTime">
                  Set Time
                </div>

                <!-- Display TimeSlot when end_time is not null or after clicking "Set Time" -->
                <TimeSlot class="w-[132px] border-gray-300" v-model:end-time="formDueDateTime.end_time"
                  :selected="formDueDateTime.end_time" @change="updateDueDateTime($event.target.value)" v-else />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="py-2">
          <Description :task="task!" />
        </div>
        <RoadBlocks :taskPriority="taskPriority" />
        <Okrx :task-priority="taskPriority" />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, onMounted, watch } from 'vue'
import { parseISO, addMinutes, format, startOfWeek, startOfDay } from 'date-fns'
import { useToast } from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

// types
import type { TaskPriority } from '@/types/Task/TaskPriority';
import type { Task } from '@/types/Task/Task';

// stores
import { taskStore } from '@/stores/task/task';
import { taskPriorityStore } from '@/stores/task/task_priority';
import { huddleStore } from '@/stores/huddle/huddle'

// composables
import { end_time } from '@/composables/utils/useDefaultScheduleTime'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import TimeSlot from '@/components/atomic-design/atoms/TimeSlot.vue'

//related components
import TaskType from './components/TaskType.vue'
import Status from './components/Status.vue'
import ProductivityLevel from './components/ProductivityLevel.vue'
import Assignee from './components/Assignee/index.vue'
import Frequency from './components/Frequency.vue'
import SetAsPriority from './components/SetAsPriority.vue'
import Description from './components/Description.vue'
import RoadBlocks from './components/RoadBlocks/index.vue'
import Okrx from './components/Okrx/index.vue'
import TaskDate from './components/TaskDate.vue'

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  }
})

// state
const modal = ref<typeof Modal>()
const form = ref<Form>(new Form({
  title: null,
}))

const formDueDateTime = ref<Form>(new Form({
  end_time: end_time,
}))

const isSetTime = ref(false)

// computed
const task = computed(() => taskStore().entries.find((i: Task) => i.task_id === props.taskPriority.task_id))
const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == props.taskPriority.huddle_id)
)
const shortDateFormat = computed(() => {
  if (!task.value?.created_at) return ''
  let isoDate = parseISO(task.value.created_at)
  return format(addMinutes(isoDate, -1 * new Date().getTimezoneOffset()), 'MMM dd, yyyy')
})


const isDatePassed = computed(() => {
  const parsedDate = parseISO(props.taskPriority.due_date);
  const today = new Date();

  if (huddle.value?.task_frequency === 'daily') {
    return startOfDay(today).getTime() > parsedDate.getTime();
  }

  // For non-daily task frequencies, check if the date is before the start of this week
  const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });
  return parseISO(props.taskPriority.due_date) < startOfThisWeek;
});


// methods
function show() {
  if (modal.value) {
    form.value.title = task.value?.title
    modal.value.show()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()

    setTimeout(() => {
      isSetTime.value = false
    }, 100)
  }
}
function setTime() {
  isSetTime.value = true
}

function submit() {
  if (task.value && form.value.title)
    taskStore().patch(task.value?.task_id, form.value, null, true).then(() => {
      useToast().success('Task has been updated successfully.', { position: 'top-right' })
    })
}

function updateDueDateTime(time: string) {
  if (time) {
    formDueDateTime.value.end_time = time
    taskPriorityStore().patch(props.taskPriority.task_priority_id, formDueDateTime.value, null, true).then(() => {
      useToast().success('Task has been updated successfully.', { position: 'top-right' })
    })
  }
}

watch(
  () => props.taskPriority.end_time,
  (newValue) => {
    formDueDateTime.value.end_time = newValue
  }, { immediate: true }
)

onMounted(() => {
  formDueDateTime.value.end_time = props.taskPriority.end_time
})


defineExpose({
  show,
  hide
})
</script>
<style scoped>
.no-padding {
  padding: 2px;
}

.no-border {
  border: none;
}
</style>
