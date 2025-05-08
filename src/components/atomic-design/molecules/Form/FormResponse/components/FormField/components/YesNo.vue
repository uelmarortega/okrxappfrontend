<template>
  <div class="relative">
    <div class="p-2 bg-gray-100 rounded border dark:bg-black-600 dark:border-gray-600 dark:text-white">
      <RadioGroup
        :required="field.is_required"
        @change="handleChange"
        v-model="model"
        :options="options"
        :name="'radio-' + field.form_field_id.toString()"
      />
    </div>
    <div v-if="readonly" class="absolute top-0 left-0 h-full w-full z-10"></div>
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
    model.value = props.form.value
  },
  { immediate: true }
)
</script>
