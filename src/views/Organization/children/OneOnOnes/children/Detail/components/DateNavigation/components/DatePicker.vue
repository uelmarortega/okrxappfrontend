<template>
  <div>
    <Dropdown dontCloseOnContentClick align="center" width="[300px]">
      <template #trigger>
        <button class="text-primary">
          {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'eeee, dd MMM yyyy') }}
        </button>
      </template>

      <template #content>
        <div class="flex">
          <VDatePicker @update:modelValue="handleUpdate" v-model="currentDate" class="mx-auto" borderless mode="date" />
        </div>
      </template>
    </Dropdown>
    <div
      v-if="!isToday"
      class="text-gray-500 text-sm text-center cursor-pointer"
      @click="setToToday"
    >
      <Fa :icon="['fal', 'undo']" />
      return to current date
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, type PropType, computed, ref, onBeforeMount, watch } from 'vue'
import { isSameDay, startOfDay } from 'date-fns'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { timerStore } from '@/stores/timer'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// states
const currentDate = ref<Date>()

// computed
const isToday = computed(() => isSameDay(timerStore().date, oneOnOneStore().currentDate))

// methods
function setToToday() {
  oneOnOneStore().setCurrentDate(startOfDay(new Date()))
}
function handleUpdate(date: Date) {
  if (date.getTime() != oneOnOneStore().currentDate.getTime()) {
    oneOnOneStore().setCurrentDate(date)
  }
}

onBeforeMount(() => {
  oneOnOneStore().setCurrentDate(new Date())
  currentDate.value = oneOnOneStore().currentDate
})

watch(
  () => oneOnOneStore().currentDate,
  () => {
    currentDate.value = oneOnOneStore().currentDate
  }
)
</script>
