<template>
  <div class="flex flex-col relative" ref="datepickerCalendar">
    <label for="date" class="mb-1 dark:text-white">By Activity Date</label>
    <div class="relative cursor-pointer select-none" @click="isOpen = !isOpen">
      <div class="absolute left-3 top-[25%]">
        <Fa :icon="['fal', 'calendar']" class="dark:text-black-400" size="md" />
      </div>
      <div>
        <div id="date-string"
          class="pl-8 pr-2 py-2 text-[.7rem] text-gray-800 border border-gray-200 bg-white rounded-md dark:text-white dark:bg-black-600 dark:border-gray-600 min-w-[200px] w-fit"
          :class="[
            isOpen ? 'ring-2 ring-primary' : '',
            range.start === null || range.end === null ? 'text-gray-500' : 'text-gray-900 ',
            'border-gray-300'
          ]">
          {{ range.start && range.end ? format(new Date(range.start), 'MMM dd, yyyy') + ' - ' + format(new
            Date(range.end), 'MMM dd, yyyy') : 'Select Date' }}
        </div>
      </div>
      <div v-if="range.start && range.end" class="absolute right-3 top-[25%]">
        <Fa :icon="['fal', 'times']" class="text-red-500" @click="clearDate" />
      </div>
    </div>

    <Transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
      <div v-if="isOpen" class="mt-16 absolute z-10 w-full right-1">
        <VDatePicker v-model.range="range" mode="date" :is-dark="isDark" title-position="left" :expanded="true" />
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watch } from 'vue'
import { format } from 'date-fns'
import { onClickOutside } from '@vueuse/core'

// stores
import { useThemeStore } from '@/stores/theme/theme'

defineProps({
  query: {
    type: Object,
    required: true
  },

})

const isOpen = ref(false)
const isDark = computed(() => useThemeStore().theme === "dark")

const datepickerCalendar = ref(null)
onClickOutside(datepickerCalendar, () => (isOpen.value = false))

const range = ref({
  start: null,
  end: null
})

const emit = defineEmits(['dateRange'])

watch(range, (newValue) => {
  emit('dateRange', {
    from: newValue.start ? format(new Date(newValue.start), 'yyyy-MM-dd') : null,
    to: newValue.end ? format(new Date(newValue.end), 'yyyy-MM-dd') : null
  })

  isOpen.value = false
}, { deep: true })

function clearDate() {
  range.value = {
    start: null,
    end: null
  }
}
</script>