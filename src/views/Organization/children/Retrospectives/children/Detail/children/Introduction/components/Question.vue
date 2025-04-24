<template>
  <div class="mb-3 text-center text-lg text-gray-700 dark:text-black-400">
    {{ formField?.label }}
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import { type Form as FormType } from '@/types/Form/Form'
import { formFieldStore } from '@/stores/form/form_field'

const props = defineProps({
  form: {
    type: Object as PropType<FormType>,
    required: true
  }
})

// computed
const formField = computed(() =>
  formFieldStore().entries.find((i) => i.form_id === props.form.form_id)
)
</script>
