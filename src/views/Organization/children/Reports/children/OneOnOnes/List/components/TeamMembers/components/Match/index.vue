<template>
  <div>
    <Day :one_on_ones="one_on_ones" :sessionMatched="sessionMatched" :sessionTotal="sessionTotal"
      :sessionCompleted="sessionCompleted" :cell="cellDate" :cellHeader="cellHeader" :activeView="activeView" />
  </div>
  <div class="absolute-center" v-if="loading">
    <Spinner size="10" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue';
import { isSameDay, parseISO } from 'date-fns';
import { Spinner } from 'flowbite-vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Session } from '@/types/Session/Session';

// relative components
import Day from './components/Day.vue';

const props = defineProps({
  one_on_ones: {
    type: Array as PropType<OneOnOne[]>,
    required: true
  },
  cellDate: {
    type: Object,
    required: true
  },
  cellHeader: {
    type: null,
  },
  activeView: {
    type: String,
    required: true
  },
})

const loading = ref(false)
const checkIfSameDay = (one_on_ones: OneOnOne[], cellDate: any) => {
  const matchedSessions: Session[] = [];
  let total = 0;
  let completed = 0;
  loading.value = true;

  for (const one_on_one of one_on_ones) {
    let sessionDetails: Session[] = [];
    if (props.activeView === 'week') {
      // @ts-ignore
      sessionDetails = one_on_one.sessions.filter((session: Session) =>
        isSameDay(parseISO(session.session_date), parseISO(cellDate.date))
      );
    } else if (props.activeView === 'month') {
      const startOfWeek = parseISO(cellDate.startOfWeek);
      const endOfWeek = parseISO(cellDate.endOfWeek);
      // @ts-ignore
      sessionDetails = one_on_one.sessions.filter((session: Session) => {
        const sessionDate = parseISO(session.session_date);
        return sessionDate >= startOfWeek && sessionDate <= endOfWeek;
      });
    } else if (props.activeView === 'year' || props.activeView === 'quarter') {
      const startOfMonth = parseISO(cellDate.startOfMonth);
      const endOfMonth = parseISO(cellDate.endOfMonth);
      // @ts-ignore
      sessionDetails = one_on_one.sessions.filter((session: Session) => {
        const sessionDate = parseISO(session.session_date);
        return sessionDate >= startOfMonth && sessionDate <= endOfMonth;
      });
    } else if (props.activeView === 'all-time') {
      // @ts-ignore
      sessionDetails = one_on_one.sessions
    }

    matchedSessions.push(...sessionDetails);
    total += sessionDetails.length;
    completed += sessionDetails.filter(session => session.status === 'completed').length;
  }

  loading.value = false;
  return { matchedSessions, total, completed };
}

const sessionMatched = computed(() => checkIfSameDay(props.one_on_ones, props.cellDate).matchedSessions)
const sessionTotal = computed(() => checkIfSameDay(props.one_on_ones, props.cellDate).total)
const sessionCompleted = computed(() => checkIfSameDay(props.one_on_ones, props.cellDate).completed)
</script>