<template>
  <div class="flex flex-row justify-content-between displays p-3 mb-4">'
    <NumberHolder :value="statistics?.one_on_ones_count" :loading="isLoading" value-class="midnight"
      label="Total 1:1 meeting rooms" :style="{ cursor: 'pointer' }" :activeView="activeView">
      <div slot="label" class="flex items-center justify-content-end" :style="{ columnGap: '5px' }">
        <i class="fal fa-info-circle text-primary" v-b-tooltip.hover
          title="Total number of meeting rooms created and active"></i>
        <span class="card-desc-xs"> Total 1:1 meeting rooms </span>
      </div>
    </NumberHolder>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';
// common components

// relative components
import NumberHolder from './components/NumberHolder.vue'

const props = defineProps({
  activeView: {
    type: String,
    required: true,
  },
  statistics: {
    type: Object,
    required: true,
  },
  isLoading: {
    type: Boolean,
  },
  conductedPercentage: {
    type: Number,
    required: false,
  },
  missedPercentage: {
    type: Number,
    required: false,
  },
  averageSessionPercentage: {
    type: Number,
    required: false,
  },
})

const getStatsAverageSession = computed(() => {
  const hours = Math.floor(
    props.statistics?.average_session_duration / 3600
  );
  const minutes = Math.floor(
    (props.statistics?.average_session_duration % 3600) / 60
  );
  const formattedHrs = String(hours).padStart(2, "0");
  const formattedMins = String(minutes).padStart(2, "0");

  return `${formattedHrs}h ${formattedMins}m`;
})
</script>