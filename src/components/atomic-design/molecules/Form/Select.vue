<template>
  <div>
    <Select
      ref="selectInput"
      v-model="form[field]"
      @keydown="form.errors.clear(field)"
      @change="form.errors.clear(field)"
      :disabled="disabled"
      :options="options"
      :class="
        (form.errors && form.errors.has(field) ? ' !border-danger focus:ring-red-300' : '') +
        ' ' +
        inputClass
      "
      :readonly="readonly"
      :name="field"
      :size="size"
      @enter="$emit('enter')"
      @input="$emit('input', $event.target.value)"
    />
   <HasError :form="form" :field="field" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref } from 'vue'
// @ts-ignore
import { HasError } from 'vform/src/components/tailwind'

// atoms
import Select from '../../atoms/Select.vue';

defineProps({
  form: {
    type: Object,
    required: true
  },
  field: {
    type: String,
    required: true
  },
  options: {
    type: Array,
    required: true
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
})

defineEmits(['input', 'enter'])

const selectInput = ref<InstanceType<typeof Select>>()

defineExpose({})
</script>
