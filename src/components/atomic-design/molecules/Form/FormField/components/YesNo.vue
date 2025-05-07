<template>
  <div>
    <label class="block mb-3 dark:text-black-400" for="">
      {{ field.label }}
      <span v-if="field.is_required" class="text-danger">*</span>
    </label>
    <div class="p-2 bg-gray-100 rounded border dark:border-gray-600 dark:bg-black-600">
      <RadioGroup
        :readonly="readonly"
        :required="field.is_required"
        @change="handleChange"
        v-model="model"
        :options="options"
        :name="'radio-' + field.form_field_id.toString()"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// common components
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import type { FormField } from '@/types/Form/FormField'
import { ref, type PropType, watch } from 'vue'

const props = defineProps({
  field: {
    type: Object as PropType<FormField>,
    required: true
  },
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  readonly: {
    type: Boolean
  }
})

// state
const model = ref()

const options = [
  { text: 'Yes', value: 'yes' },
  { text: 'No', value: 'no' }
]

// methods
function handleChange() {
  let is_match_found = false
  props.form.form_responses = props.form.form_responses.map((i: any) => {
    if (i.form_field_id === props.field.form_field_id) {
      is_match_found = true
      return {
        ...i,
        value: model.value
      }
    }
    return i
  })

  if (!is_match_found) {
    props.form.form_responses.push({
      form_field_id: props.field.form_field_id,
      value: model.value
    })
  }
}

watch(
  () => props.form,
  () => {
    const form_response = props.form.form_responses.find(
      (i: any) => i.form_field_id === props.field.form_field_id
    )
    console.log(form_response)
    if (form_response && model.value !== form_response.value) {
      model.value = form_response.value
    }
  },
  { immediate: true }
)
</script>
