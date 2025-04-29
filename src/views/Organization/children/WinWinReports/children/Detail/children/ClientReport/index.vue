<template>
  <div class="flex flex-col space-y-5">
    <GeneralInfo :win-win-report="winWinReport" isExport />
    <Teramind :win-win-report="winWinReport" isExport />
    <Feedback :win-win-report="winWinReport" isExport />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// components
import Teramind from './components/Teramind.vue';
import GeneralInfo from './components/GeneralInfo.vue';
import Feedback from './components/Feedback.vue';

defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})
</script>