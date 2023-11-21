<template>
  <div>
    <Huddle v-if="schedule.scheduleable_type === Model.Huddle" :schedule="schedule" />
    <OneOnOne v-else-if="schedule.scheduleable_type === Model.OneOnOne" :schedule="schedule" />
    <WinWinReport v-else-if="schedule.scheduleable_type === Model.WinWinReport" :schedule="schedule" />
    <Retrospective v-else-if="schedule.scheduleable_type === Model.Retrospective" :schedule="schedule" />
    <ReportOut v-else-if="schedule.scheduleable_type === Model.ReportOut" :schedule="schedule" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// enums
import Model from '@/enum/modules/Model';

// relative components
import Huddle from './components/Huddle.vue'
import OneOnOne from './components/OneOnOne/index.vue'
import WinWinReport from './components/WinWinReport/index.vue';
import Retrospective from './components/Retrospective.vue'
import ReportOut from './components/ReportOut/index.vue'

defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  }
})
</script>