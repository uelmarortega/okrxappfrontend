<template>
  <div>
    <div class="mb-5" v-for="form_field in formFields" :key="form_field.form_field.form_field_id">
      <Section v-if="form_field.form_field.type === FormFieldType.Section" :formField="form_field" :formResponseableId="formResponseableId" :formResponseableType="formResponseableType" @emitResponseDate="$event => $emit('emitResponseDate', $event)" />
      <FormField v-else :form-field="form_field" :isAbleToHideResponse="isAbleToHideResponse" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType } from 'vue'

// types
import type { Form as FormType } from '@/types/Form/Form'
import FormFieldType from '@/enum/modules/form/FormFieldType'

// stores
import { formFieldStore } from '@/stores/form/form_field'
import { formResponseStore } from '@/stores/form/form_response'

// relative components
import FormField from './components/FormField/index.vue'
import Section from './components/Section.vue'
import Model from '@/enum/modules/Model'

const props = defineProps({
  form: {
    type: Object as PropType<FormType>,
    required: true
  },
  formResponseableId: {
    type: Number,
    required: true
  },
  formResponseableType: {
    type: String,
    default: 'user'
  },
  isAbleToHideResponse: {
    type: Boolean,
    default: false
  }
})

// computed
const formFields = computed(() =>
  formFieldStore()
    .entries.filter((i) => i.form_id === props.form.form_id && (i.type === FormFieldType.Section || !i.parent_id))
    .sort((a: any, b: any) => a.order - b.order)
    .map((form_field) => {
      return {
        form_field,
        form_response: formResponseStore().entries.find(
          (i) => i.form_field_id === form_field.form_field_id && (props.formResponseableType === Model.User ? i.user_id === props.formResponseableId : (i.form_responseable_id === props.formResponseableId && i.form_responseable_type === props.formResponseableType))
        )
      }
    })
)

const emits = defineEmits(['emitResponseDate'])
watch(
  () => formFields.value,
  () => {
    if (formFields.value.length > 0) {
      const form_response = formFields.value.find(i => i.form_response)?.form_response

      if (form_response) {
        emits('emitResponseDate', form_response.updated_at)
      }
    }
  },
  { immediate: true }
)
</script>
