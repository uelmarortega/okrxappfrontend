<template>
  <div v-if="reportOut.coverage?.coverage === 'quarter'">
    <span class="mr-2">
      {{ quarter }}
    </span>
    <span class="text-sm text-muted"> ({{ dateRangeLabel }}) </span>
  </div>
  <div v-else-if="reportOut.coverage?.coverage === 'month'">
    <span class="mr-2">
      {{ `${reportOut.coverage.month} ${reportOut.coverage.year}` }}
    </span>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { addQuarters, startOfYear, endOfQuarter, format } from 'date-fns'
import { computed } from 'vue'

const props = defineProps({
  reportOut: {
    type: Object,
    required: true
  }
})

const quarter = computed(() => {
  switch (props.reportOut.coverage.quarter) {
    case 1:
      return 'Q1'
    case 2:
      return 'Q2'
    case 3:
      return 'Q3'
    case 4:
      return 'Q4'
  }

  return ''
})

const dateRangeLabel = computed(() => {
  var date = new Date()
  date.setFullYear(props.reportOut.coverage.year)

  var start_date = addQuarters(startOfYear(date), props.reportOut.coverage.quarter - 1)
  var end_date = endOfQuarter(start_date)

  return format(start_date, 'dd MMM') + ' - ' + format(end_date, 'dd MMM yyyy')
})
</script>
