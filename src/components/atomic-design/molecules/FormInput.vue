<template>
  <div>
    <Input
      ref="input"
      v-model="form[field]"
      @keydown="form.errors.clear(field)"
      @change="form.errors.clear(field)"
      :disabled="disabled"
      :class="
        (form.errors && form.errors.has(field) ? ' !border-danger focus:ring-red-300' : '') +
        ' ' +
        inputClass
      "
      :type="type"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :readonly="readonly"
      :name="field"
      :size="size"
      :min="min"
      @enter="$emit('enter')"
      @input="$emit('input', $event.target.value)"
    />
   <HasError :form="form" :field="field" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref } from 'vue'

// atoms
import Input from '@/components/atomic-design/atoms/Input.vue'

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
  type: {
    type: String,
    default: 'text'
  },
  autocomplete: {
    type: String,
    default: 'off'
  },
  readonly: {
    type: Boolean
  },
  size: {
    type: String as PropType<'sm' | 'md' | 'lg'>,
    default: 'md'
  },
  inputClass: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean
  },
  min: {
    type: String,
    default: ''
  }
})

defineEmits(['input', 'enter'])

const input = ref<InstanceType<typeof Input>>()

defineExpose({
  focus: () => {
    input.value?.focus()
  }
})
</script>
