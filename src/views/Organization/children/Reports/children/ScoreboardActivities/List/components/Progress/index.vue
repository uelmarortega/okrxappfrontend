<template>
  <div class="progress-row">
    <div :class="toleranceText">
      {{ getCurrentProgress(okrx) }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Okrx } from '@/types/Okrx/Okrx';

// npm dependencies
import { computed, onMounted, type PropType } from 'vue'

// stores
import { okrxTrendStore } from '@/stores/okrx/okrx_trend';

// composables
import useOkrxTolerance from '@/composables/utils/Okrx/Lag/useOkrxTolerance'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})
const currentStretchTargetValue = computed(() => {
  return okrxTrend.value?.trends[0]?.current_stretch_target_value || 0
})
const okrxTrend = computed(() => okrxTrendStore().entries.find(i => i.okrx_id == props.okrx.okrx_id))
const tolerance = computed(() => okrxTrend.value?.trends[0]?.tolerance || 0)

const toleranceClasses = computed(() =>
  useOkrxTolerance().getToleranceClasses(
    props.okrx,
    props.okrx.current_value,
    currentStretchTargetValue.value,
    tolerance.value
  )
)

const toleranceText = computed(() => {
  if (toleranceClasses.value.bg_class == 'bg-danger') {
    return 'danger'
  } else if (toleranceClasses.value.bg_class == 'bg-success') {
    return 'success'
  } else if (toleranceClasses.value.bg_class == 'bg-[#f6c23e]') {
    return 'yellow'
  }

  return
})

function getCurrentProgress(data: Okrx) {
  if (data.measurement_type == 'percent') {
    return `${data.current_value}%`
  } else {
    return `${data.current_value}`
  }
}


onMounted(() => {
  okrxTrendStore().fetch([props.okrx.okrx_id])
})
</script>

<style lang="scss" scoped>
.progress-row {

  .success {
    color: #34D188 !important;
  }

  .yellow {
    color: #FFA953 !important;
  }

  .danger {
    color: #FF4E66 !important;
  }
}
</style>