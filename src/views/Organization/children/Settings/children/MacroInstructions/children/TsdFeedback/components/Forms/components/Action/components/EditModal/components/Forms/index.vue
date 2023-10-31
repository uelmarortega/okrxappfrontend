
<template>
  <div>
    <div v-if="isLoaded">
      <Draggable class="relative" :list="tsdFeedbackForms" @sorted="handleSorted" :group="'tsdFeedbackForms'" handleButtonTop="5px"
        identifier-field="tsd_feedback_form_id">
        <template v-slot:body="{ item }">
          <Form :tsd-feedback-form="item" />
        </template>
      </Draggable>
    </div>
    <div v-else class="p-3 flex">
      <Spinner class="mx-auto" size="5" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, onMounted } from 'vue';
import { Spinner } from 'flowbite-vue';

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback';

// stores
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form';

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue';

// relative components
import Form from './components/Form/index.vue'

const props = defineProps({
  tsdFeedback: {
    type: Object as PropType<TsdFeedback>,
    required: true
  }
})

// state
const isLoaded = ref(false)

// computed
const tsdFeedbackForms = computed(() => tsdFeedbackFormStore().entries.filter((i) => i.tsd_feedback_id == props.tsdFeedback.tsd_feedback_id).sort((a, b) => a.order - b.order))

// functions
async function fetch() {
  await tsdFeedbackFormStore().get({
    params: {
      tsd_feedback_id: props.tsdFeedback.tsd_feedback_id,
      eager_loads: ['form'],
    }
  })
  isLoaded.value = true
}
function handleSorted(data: Array<any>) {
  // 
}

onMounted(() => {
  fetch()
})
</script>