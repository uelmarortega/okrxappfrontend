<template>
  <DailyFrequency v-if="okrx.frequency == Frequency.Daily" :okrx="okrx" />
  <OtherFrequency v-else :okrx="okrx" />
</template>
<script setup lang="ts">
// relative components
import { type PropType } from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx';

// enum
import Frequency from "@/enum/modules/okrx/Frequency"

// relative components
import DailyFrequency from './components/DailyFrequency/index.vue'
import OtherFrequency from './components/OtherFrequency/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})
</script>