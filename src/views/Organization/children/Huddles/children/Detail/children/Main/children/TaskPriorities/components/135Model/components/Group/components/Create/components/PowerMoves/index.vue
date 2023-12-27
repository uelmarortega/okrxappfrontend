<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[800px]">
      <div class="flex items-center border-b px-4 py-4">
        <p class="text-gray-900">Select OKRx Scoreboard</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>

      <div class="mt-5 text-center">
          <ButtonGroup v-model="goalCategory" :options="goalCategoryOptions" size="sm" class="w-[200px]" />
      </div>

      <div class="p-3">
        <IndividualGoalForm v-if="goalCategory == 'individual'" :form="form" />
        <TeamGoalForm v-else-if="goalCategory == 'team'" :form="form" />
      </div>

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
//npm dependencies
import { ref } from 'vue'
import { Spinner } from 'flowbite-vue'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import IndividualGoalForm from './components/IndividualGoalForm/index.vue'
import TeamGoalForm from './components/TeamGoalForm/index.vue'
const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const goalCategoryOptions = [
  { label: 'Team', value: 'team' },
  { label: 'Individual', value: 'individual' },
]

const modal: any = ref(null)
const goalCategory = ref('individual')
const emits = defineEmits(['submitOkrxIds'])


function submit() {
  if (props.form.okrx_ids.length == 0) {
    console.log("no okrx ids selected")
    //add toaster here
    return
  } else {
    emits('submitOkrxIds')
    hide()
  }
}

function show() {
  modal.value.show()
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