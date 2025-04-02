<template>
  <PerfectScrollbar v-if="isLoaded" class="p-3 !absolute w-full h-full">
    <div class="flex mb-3">
      <div class="text-gray-600 dark:text-black-400">Feedback Forms</div>
      <div class="ml-auto">
        <Button @click="add"> + Add Form </Button>
      </div>
    </div>
    <Draggable
      class="relative"
      :list="tsdFeedbackForms"
      @sorted="handleSorted"
      :group="'tsdFeedbackForms'"
      handleButtonTop="5px"
      identifier-field="tsd_feedback_form_id"
    >
      <template v-slot:body="{ item }">
        <Form :tsd-feedback-form="item" />
      </template>
    </Draggable>
    <CreateModal :tsdFeedback="tsdFeedback" :order="tsdFeedbackForms.length" ref="createModal" />
  </PerfectScrollbar>
  <div v-else class="p-3 flex">
    <Spinner color="purple" class="mx-auto" size="5" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, onMounted } from 'vue'
import { Spinner, Button } from 'flowbite-vue'

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'

// stores
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import Form from './components/Form/index.vue'
import CreateModal from './components/CreateModal/index.vue'

const props = defineProps({
  tsdFeedback: {
    type: Object as PropType<TsdFeedback>,
    required: true
  }
})

// state
const isLoaded = ref(false)
const createModal = ref<InstanceType<typeof CreateModal>>()

// computed
const tsdFeedbackForms = computed(() =>
  tsdFeedbackFormStore()
    .entries.filter((i) => i.tsd_feedback_id == props.tsdFeedback.tsd_feedback_id)
    .sort((a, b) => a.order - b.order)
)

// methods
function add() {
  createModal.value?.show()
}
async function fetch() {
  await tsdFeedbackFormStore().get({
    params: {
      tsd_feedback_id: props.tsdFeedback.tsd_feedback_id,
      eager_loads: ['form']
    }
  })
  isLoaded.value = true
}
function handleSorted(data: Array<any>) {
  tsdFeedbackFormStore().sort({
    sort_data: data.map((i: any, index: number) => ({ tsd_feedback_form_id: i.tsd_feedback_form_id, order: index + 1 }))
  })
}

onMounted(() => {
  fetch()
})
</script>
