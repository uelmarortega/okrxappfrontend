<template>
  <div>
    <Input
      v-model="form[field]"
      :class="form.errors && form.errors.has(field) ? ' border-danger' : ''"
      :type="type"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :readonly="readonly"
      :name="field"
      :size="size"
    />
    <div
      class="text-danger text-base text-center w-full py-2 mt-2 rounded bg-danger/[.15]"
      v-if="form.errors && form.errors.has(field)"
    >
      {{ form.errors.get(field) }}
    </div>
  </div>
</template>
<script setup lang="ts">
// atoms
import Input from '@/components/atomic-design/atoms/Input.vue'
import { type PropType } from 'vue';

const props = defineProps({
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
})
</script>
