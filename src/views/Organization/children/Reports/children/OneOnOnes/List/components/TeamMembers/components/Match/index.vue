<template>
  <div>
    <Day :oneOnOnes="oneOnOnes" :sessionMatched="sessionMatched" :sessionTotal="sessionTotal"
      :sessionCompleted="sessionCompleted" :cell="cellDate" :cellHeader="cellHeader" :activeView="activeView" />
  </div>
  <div class="absolute-center" v-if="loading">
    <Spinner color="purple" size="10" />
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
  oneOnOnes: {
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
const checkIfSameDay = (oneOnOnes: OneOnOne[], cellDate: any) => {
  const matchedSessions: Session[] = [];
  let total = 0;
  let completed = 0;
  loading.value = true;

  for (const one_on_one of oneOnOnes) {
    let sessionDetails: Session[] = [];
    const sessionFilter = (sessionDate: Date) => {
      if (props.activeView === 'week') {
        return isSameDay(sessionDate, parseISO(cellDate.date));
      } else if (props.activeView === 'month') {
        const startOfWeek = parseISO(cellDate.startOfWeek);
        const endOfWeek = parseISO(cellDate.endOfWeek);
        return sessionDate >= startOfWeek && sessionDate <= endOfWeek;
      } else if (['year', 'quarter'].includes(props.activeView)) {
        const startOfMonth = parseISO(cellDate.startOfMonth);
        const endOfMonth = parseISO(cellDate.endOfMonth);
        return sessionDate >= startOfMonth && sessionDate <= endOfMonth;
      }
      return false;
    };

    if (props.activeView !== 'all-time') {
      // @ts-ignore
      sessionDetails = one_on_one.sessions?.filter((session: Session) =>
        sessionFilter(parseISO(session.session_date))
      ) || [];
      total += sessionDetails.length;
      completed += sessionDetails.filter(session => session?.status === 'completed').length;
    } else {
      // @ts-ignore
      const completedSessions = one_on_one.completed_one_on_one_sessions_count;
      // @ts-ignore
      const missedSessions = one_on_one.missed_one_on_one_sessions_count;
      total += completedSessions + missedSessions;
      completed += completedSessions;
    }

    matchedSessions.push(...sessionDetails);
  }

  loading.value = false;
  return { matchedSessions, total, completed };
}

const sessionMatched = computed(() => checkIfSameDay(props.oneOnOnes, props.cellDate).matchedSessions)
const sessionTotal = computed(() => checkIfSameDay(props.oneOnOnes, props.cellDate).total)
const sessionCompleted = computed(() => checkIfSameDay(props.oneOnOnes, props.cellDate).completed)
</script>