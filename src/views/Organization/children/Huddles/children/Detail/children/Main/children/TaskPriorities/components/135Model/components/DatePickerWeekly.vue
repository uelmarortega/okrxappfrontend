<template>
  <div>
    <Dropdown align="center" width="[300px]" :dont-close-on-content-click="isDateClicked">
      <template #trigger>
        <button class="dark:text-white">
          {{ formattedWeekRange }}
        </button>
      </template>

      <template #content>
        <div class="flex dark:bg-black-900">
          <VDatePicker v-model="selectedDate" @update:modelValue="handleUpdate" class="mx-auto" borderless mode="date"
            :first-day-of-week="2" :max-date="maxDate" :attributes="[...weekAttributes, currentDateAttribute]" :is-dark="isDark"/>
        </div>
      </template>
    </Dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, watch } from 'vue';
import { format, startOfWeek, endOfWeek, subDays } from 'date-fns';

// stores
import { timerStore } from '@/stores/timer';
import { useThemeStore } from '@/stores/theme/theme';

// Common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue';

const props = defineProps(['modelValue']);
const emits = defineEmits(['update:modelValue']);
const isDateClicked = ref(true)

// States
const selectedDate = ref<Date | null>(null);
const isDark = computed(() => useThemeStore().theme === "dark")

// Computed Properties
const startOfSelectedWeek = computed(() =>
  selectedDate.value ? startOfWeek(selectedDate.value, { weekStartsOn: 1 }) : null
);
const endOfSelectedWeek = computed(() =>
  selectedDate.value ? endOfWeek(selectedDate.value, { weekStartsOn: 1 }) : null
);

const formattedWeekRange = computed(() => {
  if (!startOfSelectedWeek.value || !endOfSelectedWeek.value) return '';

  const startDate = format(startOfSelectedWeek.value, 'd MMM'); // e.g., "Nov 25"
  const endDate = format(endOfSelectedWeek.value, 'd MMM, yyyy'); // e.g., "Dec 1, 2024"

  return `${startDate} - ${endDate}`;
});

const maxDate = computed(() => subDays(timerStore().date, 1));

const weekAttributes = computed(() => {
  if (!startOfSelectedWeek.value || !endOfSelectedWeek.value) return '';
  return [
    {
      key: 'highlighted-week',
      highlight: 'gray',
      dates: {
        start: new Date(format(startOfSelectedWeek.value, 'yyyy-MM-dd')),
        end: new Date(format(endOfSelectedWeek.value, 'yyyy-MM-dd'))
      },
      popover: {
        label: 'Weekly Date Range'
      }
    },
  ];
});

const currentDateAttribute = computed(() => {
  return {
    key: 'today',
    highlight: 'blue',
    dates: new Date(),
    popover: {
      label: 'Current Date'
    }
  };
});

// Methods
function handleUpdate(date?: Date) {
  const targetDate = date || new Date();
  selectedDate.value = targetDate;
  isDateClicked.value = false

  emits('update:modelValue', {
    start: format(startOfWeek(targetDate, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
    end: format(endOfWeek(targetDate, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
  });

  setTimeout(() => {
    //make sure set to default after emitted
    isDateClicked.value = true
  }, 1000)
}
// Watch the `modelValue` to keep the state synced
watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue && newValue.start) {
      selectedDate.value = new Date(newValue.start);
    }
  },
  { immediate: true }
);
</script>
