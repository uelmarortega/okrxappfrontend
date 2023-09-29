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
    />
    <div
      class="text-danger text-base text-center w-full py-2 mt-2 rounded bg-danger/[.15]"
      v-if="form.errors && form.errors.has(field)"
    >
      {{ form.errors.get(field) }}
    </div>
  </div>
</template>
<script setup>
// dependencies

// atoms
import Input from '@/components/atomic-design/atoms/Input.vue'

const pros = defineProps({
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
  }
})
</script>
