<template>
  <Modal ref="modal">
    <div class="w-96">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t-md r-b-gray-600 dark:bg-black-700">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">Edit Presentation Time</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="flex flex-col gap-y-4 items-center justify-center bg-white p-6 rounded-b-md dark:bg-black-700">
        <InputMinute id="default_duration_per_member" v-model="reportMinutes" text="minute(s)" input-width="w-full"
          :icon="{ type: 'fal', name: 'hourglass-half' }" />
        <button type="button" @click="editReportMinute"
          class="text-white text-center flex justify-center rounded-3xl bg-green-400 hover:bg-green-500 shadow-sm px-3 py-2">
          Save
        </button>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
//components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import InputMinute from '@/components/atomic-design/molecules/InputMinute.vue'

//vue
import { ref } from 'vue'

//types
import type { User } from '@/types/User/User'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
type Participant = HuddleUser & User

// emit
const emit = defineEmits(['updateReportMinute'])

//data
const modal = ref<typeof Modal | null>(null)
const reportMinutes = ref<number | string>('')

//functions
function show() {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  modal.value?.hide()
}

function selectParticipant(selectedParticipant: Participant) {
  reportMinutes.value = selectedParticipant.report_minutes
}

function editReportMinute() {
  emit('updateReportMinute', reportMinutes.value)
  hide()
}

defineExpose({
  show,
  hide,
  selectParticipant
})
</script>