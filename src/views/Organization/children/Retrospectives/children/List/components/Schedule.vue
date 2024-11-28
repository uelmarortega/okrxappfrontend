<template>
  <div v-if="nextSchedule" class="whitespace-nowrap">
    {{ useDateFormatter().formatDateTime(nextSchedule) }}
  </div>
  <div v-else class="text-muted">No Schedule</div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'
import { format } from 'date-fns'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// enums
import Model from '@/enum/modules/Model'
import getNextSchedule from '@/lib/Schedule/GetNextSchedule'

// stores
import { scheduleStore } from '@/stores/schedule/schedule'

// common components

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// computed
const schedule = computed(() =>
  scheduleStore().entries.find(
    (i) =>
      i.scheduleable_id === props.retrospective.retrospective_id &&
      i.scheduleable_type === Model.Retrospective
  )
)
const nextSchedule = computed(() => (schedule.value?.is_recurring ? format(getNextSchedule(schedule.value) || new Date, 'yyyy-MM-dd') + ' ' + schedule.value.start_time : schedule.value?.start_date + ' ' + (schedule.value?.start_time || '')))
</script>
