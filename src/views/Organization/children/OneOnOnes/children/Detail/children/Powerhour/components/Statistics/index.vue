<template>
  <div>
    <PowerHourStatistics :actionable-data="oneOnOne" :actionable-type="Model.OneOnOne" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// relative components
import PowerHourStatistics from '@/components/atomic-design/organisms/Macros/PowerHour/Statistics/index.vue'
import Model from '@/enum/modules/Model';

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})
</script>