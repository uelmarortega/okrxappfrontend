<template>
  <div class="flex items-center border border-gray-500 rounded-md dark:border-gray-600">
    <div class="w-10 text-center p-1">
      <Fa :icon="[icon.type, icon.name]" class="text-gray-500 dark:text-black-400" />
    </div>
    <div class="">
      <input
        type="number"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        class="text-sm text-black px-1 py-[1.2px] border-y-0 transition duration-150 ease-in-out focus:border-0 focus:ring-4 focus:ring-blue-300 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none focus:appearance-none leading-[26px]
        dark:border-gray-600 dark:bg-black-600 dark:text-white dark:focus:ring-0"
        :class="inputWidth"
      />
    </div>
    <div class="text-xs text-gray-500 px-1 py-[7px] dark:text-black-400">
      {{ text }}
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: [String, Number]
  },
  icon: {
    type: Object,
    default: () => ({ type: 'fal', name: 'bell' })
  },
  text: {
    type: String,
    default: 'minute(s) before'
  },
  inputWidth: {
    type: String,
    default: 'w-8'
  }
})
</script>
