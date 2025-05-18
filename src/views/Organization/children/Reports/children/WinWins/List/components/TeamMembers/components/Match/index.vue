<template>
  <div>
    <Day :winWins="winWins" :sessionMatched="sessionMatched" :sessionTotal="sessionTotal"
      :sessionCompleted="sessionCompleted" :cell="cellDate" :cellHeader="cellHeader" :activeView="activeView" />
  </div>
  <div class="absolute-center" v-if="loading">
    <Spinner color="purple" size="10" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue';
import { isSameDay, parseISO, startOfDay, isBefore } from 'date-fns';
import { Spinner } from 'flowbite-vue';

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { Schedule } from '@/types/Schedule/Schedule';

// relative components
import Day from './components/Day.vue';

const props = defineProps({
  winWins: {
    type: Array as PropType<WinWinReport[]>,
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

//missed, on-schedule report that is not conducted on the scheduled date will be counted as missed
const missedSessions = computed(() => {
  const currentDate = startOfDay(new Date());
  return props.winWins.filter((winWin) => {
    return winWin.status === 'on-schedule' && isBefore(new Date(winWin?.schedule.start_date), currentDate);
  }).length;
});

const onSchedSession = computed(() => {
  const currentDate = new Date();
  return props.winWins.filter((winWin) => {
    const scheduleDateTime = new Date(`${winWin?.schedule.start_date}T${winWin?.schedule.start_time}`);
    const isSameDate = new Date(winWin?.schedule.start_date).toDateString() === currentDate.toDateString();
    return winWin.status === 'on-schedule' && (scheduleDateTime >= currentDate || isSameDate);
  }).length;
});


const checkIfSameDay = (winWins: WinWinReport[], cellDate: any) => {
  const matchedSessions: Schedule[] = [];
  let total = 0;
  let completed = 0;
  loading.value = true;

  for (const win_win of winWins) {
    //sechedule
    const scheduleSet = win_win?.schedule

    let sessionDetails: Schedule[] = [];

    if (scheduleSet) {
      let sessionDate = parseISO(scheduleSet.start_date);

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

        if (sessionFilter(sessionDate)) {
          sessionDetails.push(scheduleSet);
        }

        const filteredData = winWins.filter((winwin) => {
          return (
            sessionDetails.some(
              (schedule) =>
                schedule.scheduleable_id === winwin.win_win_report_id
            ) && winwin.status === "completed"
          );
        });

        //dont include DRAFT status
        const filteredDataExcludedDraft = winWins.filter((winwin) => {
          return (
            sessionDetails.some(
              (schedule) =>
                schedule.scheduleable_id === winwin.win_win_report_id
            ) && winwin.status !== "draft"
          );
        });


        total += filteredDataExcludedDraft.length;
        completed += filteredData.length


      } else {
        const completedSessions = props.winWins.filter(winWin => winWin?.status === 'completed').length;
        total = completedSessions + missedSessions.value + onSchedSession.value;
        completed = completedSessions;
      }

      matchedSessions.push(...sessionDetails);
    }
  }

  loading.value = false;
  return { matchedSessions, total, completed };
}

const sessionMatched = computed(() => checkIfSameDay(props.winWins, props.cellDate).matchedSessions)
const sessionTotal = computed(() => checkIfSameDay(props.winWins, props.cellDate).total)
const sessionCompleted = computed(() => checkIfSameDay(props.winWins, props.cellDate).completed)


</script>