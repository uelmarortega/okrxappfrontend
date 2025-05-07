<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b px-6 py-4 dark:border-b-gray-600">
        <p class="font-bold text-gray-900 dark:text-white">Convert to Task Priority</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
      </div>
      <div class="flex flex-col gap-y-4 px-6 py-4">
        <form @keydown="form.onKeydown($event)" @submit.prevent="submit">
          <div class="mb-3 dark:text-black-400">
            When converting an action item to a task priority, you can choose which huddle and you would like this task
            to appear.
          </div>

          <div class="mb-3">
            <div class="text-gray-500 mb-1 dark:text-black-400">
              Huddle
            </div>
            <HuddleSearchSelect :inputClass="form.errors.has('huddle_id') ? 'border-red-500' : ''" @selectedItem="handleHuddleSelected" @clearItem="form.huddle_id = null"/>
            <HasError :form="form" field="huddle_id" />
          </div>
          <div class="mb-3">
            <div class="text-gray-500 mb-1 dark:text-black-400">
              Assign To
            </div>
            <UserSearchSelect ref="userSearchSelect" :inputClass="form.errors.has('user_id') ? 'border-red-500' : ''" @selectedItem="handleUserSelected" @clearItem="form.user_id = null" :additionQuery="{ huddle_id: form.huddle_id }"/>
            <HasError :form="form" field="user_id" />
          </div>

          <div class="mb-3">
            <div class="text-gray-500 mb-1 dark:text-black-400">
              Date
            </div>
            <DatePicker :form="form" field="priority_date" :minDate="new Date" />
          </div>

          <div class="mb-3">
            <div class="text-gray-500 mb-1 dark:text-black-400">
              Priority
            </div>
            <FormSelect :form="form" field="priority" :options="priorityOptions" />
          </div>

          <div class="flex items-center justify-between">
            <button type="button" @click="hide" :disabled="form.busy"
              class="text-danger px-3 py-1.5 text-base rounded hover:bg-danger/[.15]">
              Discard
            </button>
            <button @click="submit" :disabled="form.busy" class="text-white bg-success px-3 py-1.5 text-base rounded">
              <spinner v-if="form.busy" class="inline-block mr-1" />
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'
// @ts-ignore
import { HasError } from 'vform/src/components/tailwind'

// custom types
import type { RetrospectiveActionItem } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveActionItem'

// lib
import Form from '@/lib/Form'

// enums
import TaskStatus from '@/enum/modules/task/TaskStatus'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import UserSearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import FormSelect from '@/components/atomic-design/molecules/Form/Select.vue'
import TaskPriority from '@/enum/modules/task/TaskPriority'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import { retrospectiveActionItemStore } from '@/stores/retrospective/retrospective_action_item'

const props = defineProps({
  retrospectiveActionItem: {
    type: Object as PropType<RetrospectiveActionItem>,
    required: true
  }
})

// refs
const userSearchSelect = ref<InstanceType<typeof UserSearchSelect>>()
const modal = ref<InstanceType<typeof Modal>>()
const form = ref(
  new Form({
    title: null,
    priority_date: null,
    priority: TaskPriority.OneBig,
    task_type: 'task',
    order: 0,
    user_id: null,
    huddle_id: null,
    status: TaskStatus.Todo,
    eager_loads: ['task']
  })
)

// computed
const priorityOptions = computed(() => ([
  { label: 'Big', value: TaskPriority.OneBig },
  { label: 'Medium', value: TaskPriority.ThreeMedium },
  { label: 'Small', value: TaskPriority.FiveSmall },
]))

// functions
function show() {
  if (modal.value) {
    modal.value.show()
  }
}
function handleHuddleSelected(huddle: any) {
  form.value.huddle_id = huddle.huddle_id
  form.value.errors.clear('huddle_id')
  userSearchSelect.value?.clear()
  form.value.user_id = null
}
function handleUserSelected(user: any) {
  form.value.user_id = user.user_id
  form.value.errors.clear('user_id')
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function submit() {
  form.value.title = props.retrospectiveActionItem.title
  taskPriorityStore()
    .post(form.value)
    .then((data: any) => {
      const _form = new Form({
        action_itemable_id: data.task_priority_id,
        action_itemable_type: 'task_priority',
        user_id: form.value.user_id,
      })
      retrospectiveActionItemStore().patch(props.retrospectiveActionItem.retrospective_action_item_id, _form)

      hide()
    })
}

defineExpose({
  show,
  hide
})
</script>
