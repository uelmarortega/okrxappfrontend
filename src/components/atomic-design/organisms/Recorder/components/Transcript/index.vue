<template>
  <div class="border border-gray-300 rounded p-4">
    <PerfectScrollbar ref="scrollbar" :options="{ wheelPropagation: false, suppressScrollX: true }"
      class="max-h-[500px] pr-5">
      <TranscriptionItem v-for="item in transcriptionItems" :key="item.id + item.user_id + item.timestamp"
        :transcription="item" :actionableData="actionableData" :actionableType="actionableType"
        :sessionMacro="session.macro_track" />
    </PerfectScrollbar>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'


// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Huddle } from '@/types/Huddle/Huddle';
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import type { ReportOut } from '@/types/ReportOut/ReportOut';
import type { Session } from '@/types/Session/Session'

// relative components
import TranscriptionItem from './components/TranscriptionItem.vue'

type ActionableData = OneOnOne | WinWinReport | Huddle | Retrospective | ReportOut


const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  actionableType: {
    type: String,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const sessionAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.is_present && i.session_id === props.session.session_id))
const transcriptionItems = computed(() => {
  const transcriptions: any[] = []
  let lastEndTime = 0; // Variable to store the end time of the last segment

  sessionAttendances.value.map((attendance) => {
    attendance.transcription?.map((transcription) => {
      transcription.segments.map((segment: any) => {
        if (segment.text === '' || segment.text === ' ...') return;

        // Adjust the start time for the segment based on the last end time
        const adjustedStart = lastEndTime;

        // Adjust the end time for the segment based on the adjusted start time and segment's duration
        const adjustedEnd = adjustedStart + (segment.end - segment.start);

        // Push the updated segment with new timestamps
        transcriptions.push({
          user_id: attendance.user_id,
          timestamp: (parseInt(transcription.timestamp) / 1000) + adjustedEnd,
          ...segment,
          start: adjustedStart,
          end: adjustedEnd,
        });

        // Update lastEndTime to be the end of the current segment
        lastEndTime = adjustedEnd;
      });
    });
  });

  return transcriptions.sort((a, b) => a.timestamp - b.timestamp);
});

</script>