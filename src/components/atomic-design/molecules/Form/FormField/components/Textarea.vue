<template>
  <div>
    <label class="mb-2 block dark:text-black-400" for="">
      {{ field.label }}
      <span v-if="field.is_required" class="text-danger">*</span>
    </label>
    <Textarea
      :readonly="readonly"
      @change="handleChange"
      :required="field.is_required"
      v-model="model"
      class="mb-1"
      rows="3"
      :placeholder="field.placeholder"
    />
    <div v-if="field.description" class="text-gray-500 text-sm dark:text-black-400">
      {{ field.description }}
    </div>
  </div>
</template>
<script setup lang="ts">
// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import { ref, type PropType, watch } from 'vue'

const props = defineProps({
  field: {
    type: Object,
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

// states
const model = ref()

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
    console.log(props.form.form_responses)
    if (form_response && model.value !== form_response.value) {
      model.value = form_response.value
    }
  },
  { immediate: true }
)
</script>
