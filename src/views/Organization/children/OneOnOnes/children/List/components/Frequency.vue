<template>
  <div v-if="!isRecurring">
    <span>Once on {{ useDateFormatter().formatDate(dateStringNotRecurring) }}</span>
  </div>
  <div v-else>
    {{ frequencyString }}
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// common lib
import GetFrequencyString from '@/lib/Schedule/GetFrequencyString'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// props
const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  }
})

// computed
const frequencyString = computed(() => GetFrequencyString(props.oneOnOne.schedule))
const dateStringNotRecurring = computed(() => props.oneOnOne.schedule?.start_date)
const isRecurring = computed(() => props.oneOnOne.schedule?.is_recurring)
</script>
