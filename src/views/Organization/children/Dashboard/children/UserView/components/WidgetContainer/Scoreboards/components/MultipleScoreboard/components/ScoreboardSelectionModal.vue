<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[800px] dark:bg-black-700">
      <div class="flex items-center border-b px-4 py-4 dark:border-b-gray-600">
        <p class="text-gray-900 dark:text-white">Select OKRx Scoreboard</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
      </div>
      <div class="mt-5 text-center px-6">
        <ButtonGroup v-model="goalCategory" :options="goalCategoryOptions" size="sm" class="w-[200px]" />
      </div>

      <div class="p-3">
        <IndividualGoalForm v-if="goalCategory == 'individual'" :form="form" :user="user" :huddle="huddle!" />
        <TeamGoalForm v-else-if="goalCategory == 'team'" :form="form" :huddle="huddle" />
      </div>

      <div class="flex items-center justify-between pb-3 px-4">
        <button type="button" @click="hide" :disabled="form.busy"
          class="text-danger px-3 py-1.5 text-base rounded hover:bg-danger/[.15]">
          Discard
        </button>
        <button :disabled="form.busy || form.okrx_ids.length == 0"
          class="text-white bg-primary px-3 py-1.5 text-base rounded dark:!bg-primary dark:!text-white"
          :class="{ '!bg-blue-300': form.okrx_ids.length === 0 }" @click="submit">
          <spinner v-if="form.busy" class="inline-block mr-1" />
          Save
        </button>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, onMounted, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// stores
import { huddleStore } from '@/stores/huddle/huddle'
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import IndividualGoalForm from './IndividualGoalForm/index.vue'
import TeamGoalForm from './TeamGoalForm/index.vue'

const props = defineProps({
  // huddleUser: {
  //   type: Object as PropType<HuddleUser>,
  //   required: true
  // },
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

const goalCategoryOptions = [
  { label: 'Team', value: 'team' },
  { label: 'Individual', value: 'individual' },
]

const abortController: any = ref(null)
const modal: any = ref(null)
const goalCategory = ref('individual')
const emits = defineEmits(['submitOkrxIds'])

// computed
const currentOrganizationId = computed(() => authStore().currentOrganization.organization_id)
const storedHuddle = ref(JSON.parse(localStorage.getItem(`dashboard_active_huddle_${currentOrganizationId.value}`) || 'null'));
const huddle = computed(() => huddleStore().entries.find(i => i.huddle_id === storedHuddle.value.huddle_id))
const user = computed(() => userStore().entries.find(i => i.user_id === authStore().user_id))

// functions
function submit() {
  if (props.form.okrx_ids.length == 0) {
    return
  } else {
    emits('submitOkrxIds')
    hide()
  }
}

function fetch() {
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()
  huddleStore().get({
    params: {
      user_id: authStore().user_id, eager_loads: [
        'huddleUsers.user.profile'
      ],
      use_fetch_history: true
    },
    abort_controller: abortController.value
  }).then((data) => {
    storedHuddle.value = data.data[0]
  })
}

function show() {
  modal.value.show()
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

onMounted(() => {
  //making sure that if there's no storedHuddle data
  //we fetch the first huddle based on users id
  if (!storedHuddle.value) {
    fetch()
  }
})


defineExpose({
  show,
  hide
})
</script>