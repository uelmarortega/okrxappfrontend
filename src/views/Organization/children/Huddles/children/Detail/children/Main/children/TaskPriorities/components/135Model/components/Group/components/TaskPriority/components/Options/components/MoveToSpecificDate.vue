<template>
  <Modal ref="createJobModal">
    <div class="w-[500px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b px-6 py-4 dark:border-b-gray-600">
        <p class="font-bold text-gray-900 dark:text-white">Pick a date</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
      </div>
      <div class="flex flex-col gap-y-4 px-6 py-4">
        <form @keydown="form.onKeydown($event)" @submit.prevent="submit">
          <datepicker
            calendar-class="!shadow-none !w-full dark:bg-black-700 border dark:border-gray-600 dark:text-black-400"
            v-model="currentDate"
            :inline="true"
            name="priority_date"
          >
          </datepicker>

          <div class="flex items-center justify-between mt-3">
            <button
              type="button"
              @click="hide"
              :disabled="form.busy"
              class="text-danger px-3 py-1.5 text-base rounded hover:bg-danger/[.15]"
            >
              Discard
            </button>
            <button
              @click="setDate"
              :disabled="form.busy"
              class="text-white bg-success px-3 py-1.5 text-base rounded"
            >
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
import { ref } from 'vue'
// @ts-ignore
import Datepicker from 'vuejs3-datepicker'
import { format, parseISO } from 'date-fns'
import { Spinner } from 'flowbite-vue'

// lib
import Form from '@/lib/Form'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  }
})

const createJobModal = ref<InstanceType<typeof Modal>>()
const form = ref(
  new Form({
    priority_date: null
  })
)
const currentDate = ref(new Date())

const show = () => {
  if (createJobModal.value) {
    createJobModal.value.show()
    setTimeout(() => {
      currentDate.value = parseISO(props.taskPriority.priority_date)
    }, 100)
  }
}

function hide() {
  if (createJobModal.value) {
    createJobModal.value.hide()
  }
}

function setDate() {
  form.value.priority_date = props.taskPriority.priority_date
}

function submit() {
  form.value.priority_date = format(currentDate.value, 'yyyy-MM-dd')
  taskPriorityStore()
    .moveToSpecificDate(props.taskPriority.task_priority_id, form.value)
    .then(() => {
      hide()
    })
}

defineExpose({
  show,
  hide
})
</script>
