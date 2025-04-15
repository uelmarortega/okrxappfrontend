<template>
  <Modal ref="modal">
    <div class="w-[30rem]">
      <div class="bg-gray-50 p-4 flex justify-between items-center rounded-t border-b dark:bg-black-700 dark:border-b-gray-600">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">
            Manage Leave
          </h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none mr-3" @click.prevent="remove">
            <Fa :icon="['fal', 'trash-alt']" v-tippy="'Remove Leave'" class="ml-auto cursor-pointer text-red-500" />
          </button>
          <button type="button" class="outline-none ring-0 focus:outline-none mr-3 dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="bg-white rounded-b px-4 pt-2 pb-4 space-y-4 dark:bg-black-700">
        <div class="space-y-1">
          <label for="huddle_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
            Leave Type
          </label>
          <Select :options="leave_options" v-model="form.type" />
        </div>

        <div class="space-y-1">
          <label for="huddle_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
            Reason
          </label>
          <FormTextarea :form="form" field="reason" />
        </div>

        <div class="space-y-1">
          <label for="huddle_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
            Leave Date
          </label>
          <div class="flex items-center space-x-2">
            <FormInput :form="form" field="start_date" type="date"
              class="w-full bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem]" />
            <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400"/>
            <FormInput :form="form" field="end_date" type="date"
              class="w-full bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem]" />
          </div>
        </div>

        <button type="button" @click="save" :disabled="form.busy"
          class="py-3 bg-blue-500 rounded w-full text-white text-center disabled:bg-blue-300">
          Update
        </button>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
//components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue';
import FormInput from '@/components/atomic-design/molecules/FormInput.vue';

//store
import { userLeaveStore } from '@/stores/user_leave';

//utils
import { ref } from 'vue';
import { format } from 'date-fns';
import type { UserLeave } from '@/types/User/UserLeave';

const modal = ref<typeof Modal | null>(null)
const full_name = ref('')
const leave_options = [
  { 'label': 'Sick Leave', 'value': 'sick' },
  { 'label': 'Vacation Leave', 'value': 'vacation' },
]

const form = ref(
  new Form({
    'user_leave_id': null,
    'user_id': null,
    'type': 'sick',
    'reason': '',
    'start_date': format(new Date(), 'yyyy-MM-dd'),
    'end_date': format(new Date(), 'yyyy-MM-dd'),
  })
)

//functions
function show() {
  form.value.errors.clear()
  modal.value?.show()
}

function hide() {
  modal.value?.hide()
}

function setLeaveEntry(name: string, selected_leave_entry: UserLeave) {
  full_name.value = name
  form.value.update({
    user_leave_id: selected_leave_entry.user_leave_id,
    user_id: selected_leave_entry.user_id,
    type: selected_leave_entry.type,
    reason: selected_leave_entry.reason,
    start_date: selected_leave_entry.start_date,
    end_date: selected_leave_entry.end_date,
  })
}

function save() {
  userLeaveStore().patch(form.value.user_leave_id, form.value)
    .then(() => {
      toast.success('Leave entry updated', {
        position: 'top-right',
      })
      form.value.reason = ''
      hide()
    })
    .catch((error: any) => {
      console.error('failed to update leave entry', error)
    })
}

function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Remove Leave',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes',
  }).then((answer: any) => {
    if (answer.isConfirmed) {
      userLeaveStore().delete(form.value.user_leave_id)
        .then(() => {
          toast.success('Leave entry removed', {
            position: 'top-right',
          })
          hide()
        })
        .catch((error: any) => {
          console.error('failed to removed leave entry', error)
        })
    }
  })
}

defineExpose({
  setLeaveEntry,
  show,
  hide,
})
</script>