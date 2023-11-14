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
          <VDatePicker v-model="module" class="mx-auto" borderless mode="date" />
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
import { onMounted, type PropType, computed, ref } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import { isSameDay, startOfDay } from 'date-fns'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import { timerStore } from '@/stores/timer'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// states
const module = ref<Date>()

// computed
const isToday = computed(() => isSameDay(timerStore().date, oneOnOneStore().currentDate))

// methods
function setToToday() {
  oneOnOneStore().setCurrentDate(startOfDay(new Date()))
}

onMounted(() => {
  oneOnOneStore().setCurrentDate(new Date())
  module.value = oneOnOneStore().currentDate
})
</script>
