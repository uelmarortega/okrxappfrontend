<template>
  <div class="flex items-center">
    <input id="default-checkbox" type="checkbox" :value="value" :class="`${customClass}`"
      class="w-4 h-4 text-indigo-600 bg-gray-100 border border-gray-300 rounded focus:ring-blue-300 dark:bg-black-600 dark:border-gray-600" v-model="check"
      :disabled="disabled" />
    <div for="default-checkbox" class="ml-2 text-base text-gray-900 grow dark:text-black-400">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useVModel } from '@vueuse/core'

const props = defineProps({
  modelValue: [Boolean, Array],
  disabled: Boolean,
  value: [Object, String],
  customClass: [String]
})

const emit = defineEmits(['update:modelValue'])
const check = useVModel(props, 'modelValue', emit)
</script>
