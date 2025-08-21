<template>
  <div>
    <label class="mb-2 block dark:text-black-400" :for="field.form_field_id">
      {{ field.label }}
      <span v-if="field.is_required" class="text-danger">*</span>
    </label>
    <Default :id="field.form_field_id" :isEditable="!readonly" @change="handleChange" :placeholder="field.placeholder"
      v-model="model" class="border bg-white rounded dark:border-gray-600 dark:bg-black-600 dark:text-white"
      :debounce="1000">
    </Default>
    <input v-if="field.is_required" :name="field.form_field_id" v-model="hiddenTextValue" ref="hiddenInput" type="text"
      :required="field.is_required" class="absolute opacity-0 pointer-events-none h-0 w-0" />
    <div v-if="field.description" class="text-gray-500 text-sm dark:text-black-400">
      {{ field.description }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch, computed } from 'vue'

// common components
import Default from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'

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
const hiddenInput = ref()

const hiddenTextValue = computed(() => {
  return model.value ? model.value.replace(/<p>|<\/p>|<br\s*\/?>|&nbsp;|\s/g, '') : ''
})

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

    if (form_response && model.value !== form_response.value) {
      model.value = form_response.value
    }
  },
  { immediate: true }
)
</script>
