<template>
  <div class="relative inline-block text-left">
    <div>
      <button @click="toggleDropdown" class="dark:text-white">
        <slot name="selected" />
      </button>
    </div>
    <div v-if="isOpen" class="absolute mt-2 w-[250px] rounded-md shadow-lg bg-white z-40 dark:bg-black-600">
      <div class="p-2">
        <input
          v-model="inputValue"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-300 dark:bg-black-700 dark:text-white dark:border-gray-600"
          placeholder="Type to filter"
        />
      </div>
      <PerfectScrollbar ref="scrollbar" class="absolute max-h-64">
        <div
          v-for="(option, index) in options"
          :key="index"
          @click="selectOption(option)"
          class="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-black-700 dark:text-white"
        >
          <div class="flex" v-if="displayIcon">
            <img class="mr-2 w-[22px] h-[15px]" :src="option.flag" />
            <span class="dark:text-white">{{ option[displayName || ''] }}</span>
          </div>
          <div v-else>{{ option[displayName || ''] ? option[displayName || ''] : option }}</div>
        </div>
      </PerfectScrollbar>
    </div>
    <slot name="required" />
  </div>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'

import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

const isOpen = ref(false)
const inputValue = ref('')
const scrollbar = ref(null)

const emits = defineEmits(['change:inputValue', 'selectedOption'])
const props = defineProps({
  options: {
    type: Array<any>,
    required: true
  },
  displayIcon: {
    type: Boolean,
    default: false
  },
  displayName: {
    type: String,
    require: false
  },
  for: {
    type: String,
    require: true
  }
})

watch(inputValue, (newValue) => {
  emits('change:inputValue', newValue)
})

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}
const selectOption = (option: any) => {
  isOpen.value = false
  emits('selectedOption', { value: option[props.displayName || ''], for: props.for })
}
</script>
