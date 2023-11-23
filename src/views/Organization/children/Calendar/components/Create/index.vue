<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded" :class="form.scheduleable_type == 'win_win_report' ? 'w-[1100px]' : 'w-[800px]'">
      <div class="flex items-center border-b px-4 py-4">
        <p class="text-gray-900">Create new meeting</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>

      <form class="mb-3 min-h-[500px] px-4" @keydown="form.onKeydown($event)" @submit.prevent="submit">
        <Activity class="my-4" :form="form" :participants="participants" />

        <pre>test: {{ dynamicData }}</pre>

      </form>
      <div class="flex items-center justify-between pb-3 px-4">
        <button type="button" @click="hide" :disabled="form.busy"
          class="text-danger px-3 py-1.5 text-base rounded hover:bg-danger/[.15]">
          Discard
        </button>
        <button :disabled="form.busy" class="text-white bg-primary px-3 py-1.5 text-base rounded" @click="submit">
          <spinner v-if="form.busy" class="inline-block mr-1" />
          Save
        </button>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Spinner } from 'flowbite-vue'
import { format } from 'date-fns'
import { useToast } from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-bootstrap.css';

// lib
import Form from '@/lib/Form'

// composables
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// relative components
import Activity from './components/Activity/index.vue'

// store
import { scheduleStore } from '@/stores/schedule/schedule'

const $toast = useToast();
const modal: any = ref(null)
const form: any = ref(
  new Form({
    scheduleable_type: 'huddle',
    title: null,
    start_date: format(scheduleStore().currentDate, 'yyyy-MM-dd'),
    end_date: format(scheduleStore().currentDate, 'yyyy-MM-dd'),
    start_time: start_time,
    end_time: end_time,
    is_all_day_event: false,
    is_recurring: true,
    frequency: 'day',
    frequency_number: 1,
    frequency_days: [
      { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
      { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
      { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
      { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
      { alias: 'F', name: 'Friday', day_of_week: 'day-6' }
    ],
    frequency_on: 'day-of-month',
    participants: [],

    // one on one fields
    leader_user_id: null,
    member_user_id: null,
    observers: [],

    //winwin
    user_id: null,
    facilitator_id: null,
    role: null,
    employment_start_date: null,
    period_start_date: null,
    period_end_date: null,
    review_date: null,
    review_time: null
  })
)

const participants: any = ref({ users: [] })

function submit() {
  //TODO
  //expand and fixed small components
  //simple submission to expand soon after uelmar's display of meetings..
  if (validateParticipants()) {
    scheduleStore().post(form.value)
      .then((data: any) => {
        $toast.success('Schedule created', {
          position: 'top-right',
        })
        hide()
      })
      .catch((error: any) => {
        console.error(error)
      })
  }
}

function prefillForm() {
  form.value.scheduleable_type = 'huddle'
  form.value.start_date = format(scheduleStore().currentDate, 'yyyy-MM-dd')
  form.value.end_date = format(scheduleStore().currentDate, 'yyyy-MM-dd')
  form.value.frequency = 'day'
  form.value.frequency_on = 'day-of-month'
  form.value.frequency_number = 1
  form.value.is_recurring = true
}

function validateParticipants() {
  switch (form.value.scheduleable_type) {
    case 'huddle':
      if (participants.value.users.length == 0) {
        return false
      }
      break
    case 'one_on_one':
      // 
      break
    case 'win_win_report':
      // 
      break
    case 'retrospective':
      // 
      break
  }

  if (form.value.scheduleable_type == 'huddle' || form.value.scheduleable_type == 'retrospective') {
    form.value.participants = participants.value.users.map((i: any) => ({
      role: i.role,
      user_id: i.user.user_id,
    }));
  }

  return true
}


function show() {
  modal.value.show()
  form.value.reset()
  prefillForm()
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

defineExpose({
  show,
  hide
})
</script>
