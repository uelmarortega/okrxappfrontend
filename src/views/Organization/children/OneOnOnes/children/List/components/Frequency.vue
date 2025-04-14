<template>
  <div v-if="schedule" class="dark:text-black-400">
    <div v-if="!isRecurring">
      <span>Once on {{ useDateFormatter().formatDate(dateStringNotRecurring) }}</span>
    </div>
    <div v-else class="dark:text-black-400">
      {{ frequencyString }}
    </div>
  </div>
  <div v-else class="text-gray-400 dark:text-black-400">
    No schedule
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// common lib
import GetFrequencyString from '@/lib/Schedule/GetFrequencyString'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import { scheduleStore } from '@/stores/schedule/schedule';
import Model from '@/enum/modules/Model';

// props
const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  }
})

// computed
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_type === Model.OneOnOne && i.scheduleable_id === props.oneOnOne.one_on_one_id))
const frequencyString = computed(() => GetFrequencyString(schedule.value))
const dateStringNotRecurring = computed(() => schedule.value?.start_date || '')
const isRecurring = computed(() => schedule.value?.is_recurring)
</script>
