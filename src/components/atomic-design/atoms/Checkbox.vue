<template>
  <div class="flex items-center">
    <input id="default-checkbox" type="checkbox" :value="value" :class="`${customClass}`"
      class="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-300" v-model="check"
      :disabled="disabled" />
    <div for="default-checkbox" class="ml-2 text-base text-gray-900 dark:text-gray-300 grow dark:!text-black-400">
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
