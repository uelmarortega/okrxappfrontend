<template>
  <div>
    <Dropdown align="center" width="[300px]" :dont-close-on-content-click="isDateClicked">
      <template #trigger>
        <button class="dark:text-white">
          {{ formattedDate }}
        </button>
      </template>

      <template #content>
        <div class="flex">
          <VDatePicker @update:modelValue="handleUpdate" v-model="currentDate" class="mx-auto" borderless mode="date"
            :max-date="maxDate" :is-dark="isDark" />
        </div>
      </template>
    </Dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { format, subDays } from 'date-fns'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import { timerStore } from '@/stores/timer';
import { useThemeStore } from '@/stores/theme/theme'

const props = defineProps(['modelValue'])
const isDateClicked = ref(true)
const emits = defineEmits(['update:modelValue'])
const isDark = computed(() => useThemeStore().theme === "dark")

// states
const currentDate = ref<Date>()

// computed
const formattedDate = computed(() => useDateFormatter().formatDate(props.modelValue))
const maxDate = computed(() => subDays(timerStore().date, 1))

// methods
function handleUpdate(date: Date) {
  isDateClicked.value = false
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
