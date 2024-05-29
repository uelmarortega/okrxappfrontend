<template>
  <div>
    <FormField
      class="mb-5"
      :form-field="form_field"
      v-for="form_field in formFields"
      :key="form_field.form_field.form_field_id"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType } from 'vue'

// types
import type { Form as FormType } from '@/types/Form/Form'

// stores
import { formFieldStore } from '@/stores/form/form_field'
import { formResponseStore } from '@/stores/form/form_response'

// relative components
import FormField from './components/FormField/index.vue'

const props = defineProps({
  form: {
    type: Object as PropType<FormType>,
    required: true
  },
  formResponseableId : {
    type: Number,
    required: true
  },
  formResponseableType : {
    type: String,
    default: 'win_win_client_poc'
  }
})

// computed
const formFields = computed(() =>
  formFieldStore()
    .entries.filter((i) => i.form_id === props.form.form_id)
    .map((form_field) => {
      return {
        form_field,
        form_response: formResponseStore().entries.find(
          (i) => i.form_field_id === form_field.form_field_id && i.form_responseable_id  === props.formResponseableId && i.form_responseable_type === props.formResponseableType
        )
      }
    })
)

const emits = defineEmits(['emitResponseDate'])
watch(
  () => formFields.value,
  () => {
    if (formFields.value.length > 0) {
      const form_response = formFields.value[0].form_response

      if (form_response) {
        emits('emitResponseDate', form_response.updated_at)
      }
    }
  },
  { immediate: true }
)
</script>
