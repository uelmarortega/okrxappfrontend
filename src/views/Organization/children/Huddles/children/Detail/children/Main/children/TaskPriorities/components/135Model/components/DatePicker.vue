<template>
  <div>
    <Dropdown dontCloseOnContentClick ref="dropdown" align="center" width="[300px]">
      <template #trigger>
        <button type="button" class="dark:text-white">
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
const emits = defineEmits(['update:modelValue'])
const isDark = computed(() => useThemeStore().theme === "dark")
const dropdown = ref<InstanceType<typeof Dropdown>>()

// states
const currentDate = ref<Date>()

// computed
const formattedDate = computed(() => useDateFormatter().formatDate(props.modelValue))
const maxDate = computed(() => subDays(timerStore().date, 1))

// methods
function handleUpdate(date: Date) {
  dropdown.value?.close()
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
