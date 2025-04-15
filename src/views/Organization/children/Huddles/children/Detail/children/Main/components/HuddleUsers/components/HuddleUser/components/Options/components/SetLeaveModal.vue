<template>
  <Modal ref="modal">
    <div class="w-[30rem]">
      <div class="bg-gray-50 p-4 flex justify-between items-center rounded-t dark:bg-black-700 border-b dark:border-b-gray-600">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal capitalize dark:text-white">
            Set Leave for {{ form.user_id === authStore().user_id ? 'Me' : full_name }}
          </h1>
        </div>
        <div>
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
            <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400" />
            <FormInput :form="form" field="end_date" type="date"
              class="w-full bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem]" />
          </div>
        </div>

        <button type="button" @click="save" :disabled="form.busy"
          class="py-3 bg-blue-500 rounded w-full text-white text-center disabled:bg-blue-300">
          Save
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
import { authStore } from '@/stores/auth';

//utils
import { ref } from 'vue';
import { format } from 'date-fns';

const modal = ref<typeof Modal | null>(null)
const full_name = ref('')
const leave_options = [
  { 'label': 'Sick Leave', 'value': 'sick' },
  { 'label': 'Vacation Leave', 'value': 'vacation' },
]

const form = ref(
  new Form({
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

function setUser(user_id: number, name: string) {
  full_name.value = name
  form.value.user_id = user_id
}

function save() {
  userLeaveStore().post(form.value)
    .then(() => {
      toast.success('Leave entry added', {
        position: 'top-right',
      })
      form.value.reason = ''
      hide()
    })
    .catch((error: any) => {
      console.error('failed to add leave entry', error)
    })
}

defineExpose({
  setUser,
  show,
  hide,
})
</script>