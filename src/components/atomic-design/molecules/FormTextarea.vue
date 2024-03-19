<template>
  <div>
    <Textarea v-model="form[field]" :class="[form.errors.has(field) ? ' !border-danger' : '', resize ? 'resize-y' : '']"
      :placeholder="placeholder" :autocomplete="autocomplete" :readonly="readonly" :disabled="disabled" :name="field"
      @keydown="form.errors.clear(field)" @change="form.errors.clear(field)"
      @input="$emit('input', $event.target.value)" />
    <HasError :form="form" :field="field" />
  </div>
</template>
<script setup lang="ts">
// dependencies

// atoms
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
// @ts-ignore
import { HasError } from 'vform/src/components/tailwind'

defineProps({
  form: {
    type: Object,
    required: true
  },
  field: {
    type: String,
    required: true
  },
  placeholder: {
    type: String
  },
  autocomplete: {
    type: String,
    default: 'off'
  },
  readonly: {
    type: Boolean
  },
  disabled: {
    type: Boolean
  },
  resize: {
    type: Boolean
  }
})

defineEmits(['input'])
</script>
