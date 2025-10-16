<template>
  <div ref="datepicker">
    <button type="button" class="dark:text-white" @click="isOpen = !isOpen">
      {{ formattedDate }}
    </button>

    <Transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
      <div v-if="isOpen" class="mt-1 absolute left-[280px] z-50 w-[300px]">
        <VDatePicker v-model="currentDate" @update:modelValue="handleUpdate" mode="date" :max-date="maxDate"
          :is-dark="isDark" expanded />
      </div>
    </Transition>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { format, subDays } from 'date-fns'
import { onClickOutside } from '@vueuse/core'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { timerStore } from '@/stores/timer';
import { useThemeStore } from '@/stores/theme/theme'


const props = defineProps(['modelValue'])
const emits = defineEmits(['update:modelValue'])
const isDark = computed(() => useThemeStore().theme === "dark")

// states
const currentDate = ref<Date>()
const isOpen = ref(false)
const datepicker = ref(null)

// computed
const formattedDate = computed(() => useDateFormatter().formatDate(props.modelValue))
const maxDate = computed(() => subDays(timerStore().date, 1))
onClickOutside(datepicker, () => (isOpen.value = false))

// methods
function handleUpdate(date: Date) {
  isOpen.value = false
  if (date.getTime() != currentDate.value?.getDate()) {
    currentDate.value = date
    emits('update:modelValue', format(date, 'yyyy-MM-dd'))
  }
}

watch(() => props.modelValue, () => {
  if (props.modelValue) {
    currentDate.value = new Date(props.modelValue)
  }
}, { immediate: true })
</script>
