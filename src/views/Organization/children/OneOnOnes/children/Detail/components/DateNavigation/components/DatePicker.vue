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
          <VDatePicker class="mx-auto" borderless v-model="oneOnOneStore().currentDate" mode="date" />
        </div>
      </template>
    </Dropdown>
    <div v-if="!isToday" class="text-gray-500 text-sm text-center cursor-pointer" @click="setToToday">
      <Fa :icon="['fal', 'undo']" />
      return to current date
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, watch, type PropType, computed } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import { sessionStore } from '@/stores/session/session';
import { format, isSameDay, startOfDay } from 'date-fns';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import { timerStore } from '@/stores/timer';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// computed
const isToday = computed(() => isSameDay(timerStore().date, oneOnOneStore().currentDate))

// functiosn
function setToToday() {
  oneOnOneStore().setCurrentDate(startOfDay(new Date))
}

onMounted(() => {
  oneOnOneStore().setCurrentDate(new Date())
})

watch(() => oneOnOneStore().currentDate, () => {
  console.log(oneOnOneStore().currentDate)
  sessionStore().get({
    params: {
      sessionable_id: props.oneOnOne.one_on_one_id,
      sessionable_type: 'one_on_one',
      session_date: format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
    },
    use_fetch_history: true
  })
})
</script>
