<template>
  <div class="date-navigation flex justify-center items-center py-2 bg-white">
    <div>
      <button>
        <Fa :icon="['fal', 'chevron-left']" />
      </button>
    </div>
    <div class="px-3">
      <a
        href="javascript:void(0)"
        class="cursor-pointer text-primary"
        ref="current-date"
        id="current-date"
      >
        {{ dateFormatSelected }}
      </a>

      <Tooltip ref="tooltip" triggerElId="current-date" theme="light" class="border">
        <CalendarPreview />
      </Tooltip>
    </div>
    <button>
      <Fa :icon="['fal', 'chevron-right']" />
    </button>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, watch } from 'vue'
import { format, addDays, subDays } from 'date-fns'

//common components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

//relative components
import CalendarPreview from './CalendarPreview.vue'

// store
import { fromDateFnsStore } from '@/stores/schedule/fromDateFns'

const props = defineProps({
  view: {
    type: String,
    required: true
  }
})

const dateFormatSelected = computed(() => {
  if (props.view == 'day') {
    return format(fromDateFnsStore().currentDate, 'dd MMMM yyyy')
  } else if (props.view == 'week') {
    return (
      format(fromDateFnsStore().startOfWeek, 'dd MMMM') +
      ' - ' +
      format(fromDateFnsStore().endOfWeek, 'dd MMMM yyyy')
    )
  } else if (props.view == 'month') {
    return format(fromDateFnsStore().currentMonth, 'MMMM yyyy')
  }
})
</script>
