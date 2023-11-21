<template>
  <div class="flex items-center">
    <Radio
      :readonly="readonly"
      :required="required"
      :disabled="disabled"
      class="mr-5"
      v-for="(option, index) in options"
      :key="index"
      :name="name"
      :idProp="name + '-' + option.value"
      :value="option.value"
      :checked="modelValue === option.value"
      @change="$emit('update:modelValue', option.value)"
    >
      <span class="px-1 inline-block" v-if="option.icon">
        <slot></slot>
      </span>
      {{ option.text }}
    </Radio>
  </div>
</template>

<script setup>
import Radio from '@/components/atomic-design/atoms/Radio.vue'

defineProps({
  modelValue: {
    type: [String, Boolean, Number],
    required: true
  },
  options: {
    type: Array,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  disabled: {
    type: Boolean,
    default: false
  },
  required: {
    type: Boolean,
    default: false
  },
  readonly: {
    type: Boolean
  }
})
</script>
