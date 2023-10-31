<template>
  <div class="flex border rounded p-2 bg-white">
    <div class="grow">
      {{ form?.title }}
    </div>
    <div>
      <button class="px-2 hover:text-primary">
        <Fa :icon="['fal', 'pen']" />
      </button>
      <button class="px-3 hover:text-danger">
        <Fa :icon="['fal', 'trash-alt']" />
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm';

// stores
import { formStore } from '@/stores/form/form';

const props = defineProps({
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  },
})

// computed
const form = computed(() => formStore().entries.find((i) => i.form_id == props.tsdFeedbackForm.form_id))
</script>