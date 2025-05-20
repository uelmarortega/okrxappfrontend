<template>
  <button type="button" class="relative inline-flex items-center" @click="checkbox.click()">
    <input
      ref="checkbox"
      type="checkbox"
      value=""
      class="sr-only peer"
      :checked="modelValue"
      @change="$emit('update:modelValue', $event.target.checked)"
    />
    <div
      class="cursor-pointer w-[44px] h-[22px] peer-checked:w-[47px] select-none flex items-center bg-danger rounded-full peer-checked:after:translate-x-full after:-translate-x-1 peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:left-[6px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success"
    >
      <div
        class="text-white text-sm transition-all ease duration-200"
        :class="[modelValue ? 'pl-1' : 'pr-1 ml-auto']"
      >
        {{ modelValue ? 'Yes' : 'No' }}
      </div>
    </div>
    <span
      class="ml-2 text-base font-normal text-black leading-normal dark:text-black-400"
      v-if="label"
      >{{ label }}</span
    >
  </button>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  label: {
    type: String
  },
  modelValue: {
    type: Boolean,
    required: true
  }
})

const checkbox = ref<HTMLInputElement>(null);
</script>
