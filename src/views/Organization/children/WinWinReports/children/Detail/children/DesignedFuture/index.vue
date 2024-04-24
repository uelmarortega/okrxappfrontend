<template>
  <div class="absolute w-full h-full bg-white rounded border flex flex-col">
    <div class="border-b p-3 flex">
      <div class="font-semibold text-lg">Designed Future</div>
    </div>
    <div class="relative grow p-4">
      <Note title="What is your 3 year career goal?" type="three_year_career_goal" :winWinReport="winWinReport" />
      <Note title="What is your salary goal? by when?" type="three_year_career_goal" :winWinReport="winWinReport" />
      <Note title="What are you currently not doing that you would like " type="three_year_career_goal" :winWinReport="winWinReport" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// relative components
import Note from './components/Note.vue';

defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

</script>