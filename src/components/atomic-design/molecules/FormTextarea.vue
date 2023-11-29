<template>
  <div>
    <Textarea
      v-model="form[field]"
      :class="form.errors.has(field) ? ' !border-danger' : ''"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :readonly="readonly"
      :disabled="disabled"
      :name="field"
      @input="$emit('input', $event.target.value)"
    />
    <div
      class="text-danger text-base text-center w-full py-2 mt-2 rounded bg-danger/[.15]"
      v-if="form.errors.has(field)"
    >
      {{ form.errors.get(field) }}
    </div>
  </div>
</template>
<script setup lang="ts">
// dependencies

// atoms
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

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
})

defineEmits(['input'])
</script>
