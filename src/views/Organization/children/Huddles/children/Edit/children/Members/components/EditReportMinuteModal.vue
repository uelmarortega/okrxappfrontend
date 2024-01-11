<template>
  <Modal ref="modal">
    <div class="w-96">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t-md">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal">Edit Presentation Time</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="flex flex-col gap-y-4 items-center justify-center bg-white p-6 rounded-b-md">
        <InputMinute id="default_duration_per_member" v-model="reportMinutes" text="minute(s)" input-width="w-full"
          :icon="{ type: 'fal', name: 'hourglass-half' }" />
        <button type="button" @click="saveReportMinute"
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
import { useToast } from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-bootstrap.css'

//vue
import { ref, type PropType } from 'vue'

//store
import { huddleUserStore } from '@/stores/huddle/huddle_user'

//types
import type { User } from '@/types/User/User'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
type Participant = HuddleUser & User

const props = defineProps({
  participants: {
    type: Array as PropType<Participant[]>,
    required: true,
  }
})

//data
const toast = useToast()
const modal = ref<typeof Modal | null>(null)
const participant = ref<Participant | null>(null)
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
  participant.value = selectedParticipant
}

function saveReportMinute() {
  huddleUserStore()
    .patch(
      Number(participant.value?.huddle_user_id),
      new Form({
        report_minutes: reportMinutes.value
      })
    )
    .then(() => {
      const editedParticipant = props.participants.find(p => p.huddle_user_id === participant.value?.huddle_user_id)
      if (editedParticipant) {
        editedParticipant.report_minutes = Number(reportMinutes.value)
      }
      toast.success('Successfully updated reporting time.', {
        position: 'top-right',
      })
    })

  hide()
}

defineExpose({
  show,
  selectParticipant
})
</script>