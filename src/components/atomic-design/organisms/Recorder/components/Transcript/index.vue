<template>
  <div class="border border-gray-300 rounded p-4">
    <PerfectScrollbar ref="scrollbar" :options="{ wheelPropagation: false, suppressScrollX: true }"
      class="max-h-[500px] pr-5">
      <TranscriptionItem v-for="item in transcriptionItems" :key="item.id + item.user_id + item.timestamp"
        :transcription="item" />
    </PerfectScrollbar>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, nextTick } from 'vue'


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
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const sessionAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.is_present && i.session_id === props.session.session_id))
const transcriptionItems = computed(() => {
  const transcriptions: any[] = []

  sessionAttendances.value.map((attendance) => {
    attendance.transcription?.map((segments) => {
      segments.segments.map((segment: any) => {
        if (segment.text === '' || segment.text === ' ...') return
        transcriptions.push({
          user_id: attendance.user_id,
          timestamp: (parseInt(segments.timestamp) / 1000) + parseFloat(segment.end),
          ...segment,
        })
      })
    })
  })

  console.log(transcriptions.sort((a, b) => a.timestamp - b.timestamp))

  return transcriptions.sort((a, b) => a.timestamp - b.timestamp)
})


</script>