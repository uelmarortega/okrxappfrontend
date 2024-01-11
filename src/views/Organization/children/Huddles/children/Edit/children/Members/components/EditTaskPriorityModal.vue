<template>
  <Modal ref="modal">
    <div class="w-96">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t-md">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal">Change Task Priority Format</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="w-full flex flex-col gap-y-4 items-center bg-white p-6 rounded-b-md">
        <Select v-model="taskPriority" :options="taskPriorityFormatOptions" class="w-full" />
        <button type="button" @click="saveTaskPriority"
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
import Select from '@/components/atomic-design/atoms/Select.vue'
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
const taskPriority = ref<string>('')
const taskPriorityFormatOptions = [
  { label: 'Please select an option', value: '' },
  { label: 'Top 3 Daily', value: 'top-3' },
  { label: '1-3-5 Model', value: '1-3-5-model' },
]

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
  taskPriority.value = selectedParticipant.task_priority_format
  participant.value = selectedParticipant
}

function saveTaskPriority() {
  if (taskPriority.value === null) {
    hide()
    return
  }

  huddleUserStore()
    .patch(
      Number(participant.value?.huddle_user_id),
      new Form({
        task_priority_format: taskPriority.value
      })
    )
    .then(() => {
      const editedParticipant = props.participants.find(p => p.huddle_user_id === participant.value?.huddle_user_id)
      if (editedParticipant) {
        editedParticipant.task_priority_format = taskPriority.value
      }
      toast.success('Task priority format updated.', {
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