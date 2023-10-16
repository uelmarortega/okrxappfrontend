<template>
  <Modal ref="modal" title="">
    <div class="w-[800px] bg-white rounded">
      <div class="flex items-center border-b px-4 py-4">
        <p class="text-gray-900">Create new meeting</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <form
        class="mb-3 m-h-[500px] px-4"
        @keydown="form.onKeydown($event)"
        @submit.prevent="submit"
      >
        <Activity class="my-4" :form="form" :participants="participants" />
        <div class="flex items-center justify-between pb-3">
          <button
            type="button"
            @click="hide"
            :disabled="form.busy"
            class="text-danger px-3 py-1.5 text-base rounded hover:bg-danger/[.15]"
          >
            Discard
          </button>
          <button :disabled="form.busy" class="text-white bg-primary px-3 py-1.5 text-base rounded">
            <spinner v-if="form.busy" class="inline-block mr-1" />
            Save
          </button>
        </div>
      </form>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Spinner } from 'flowbite-vue'
import { format } from 'date-fns'

// lib
import Form from '@/lib/Form'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// relative components
import Activity from './components/Activity/index.vue'

// store
import { dateStore } from '@/stores/schedule/date'

const modal: any = ref(null)
const form: any = ref(
  new Form({
    scheduleable_type: null,
    title: null,
    start_date: null,
    end_date: null,
    start_time: null,
    end_time: null,
    is_all_day_event: null,
    is_recurring: null,
    frequency: null,
    frequency_number: null,
    frequency_days: null,
    frequency_on: null,
    participants: []
  })
)

const participants: any = ref({ users: [] })

function submit() {
  console.log('submit clicked:::')
}

function show() {
  modal.value.show()
  prefillForm()
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function prefillForm() {
  form.scheduleable_type = 'huddle'
  form.start_date = format(dateStore().currentDate, 'yyyy-MM-dd')
  form.end_date = format(dateStore().currentDate, 'yyyy-MM-dd')
  form.frequency = 'day'
  form.frequency_on = 'day-of-month'
  form.frequency_number = 1
  form.is_recurring = true

  console.log('testdat::', form)
}

defineExpose({
  show,
  hide
})
</script>
