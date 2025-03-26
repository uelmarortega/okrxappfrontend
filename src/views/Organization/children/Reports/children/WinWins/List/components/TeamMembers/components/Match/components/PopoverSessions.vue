<template>
  <div class="grow flex flex-col">
    <Popper ref="popper" trigger="click-to-open" :referenceProps="referenceProps" placement="top">
      <template #trigger>
        <slot />
      </template>
      <template #default="{ close }">

        <div class="w-[500px] px-2 py-4">

          <div class="flex items-center p-2 !py-0">
            <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap dark:text-white">
              {{ formattedDateRange }}
            </h6>
            <div class="ml-auto flex font-semibold dark:text-white" @click="close" v-tippy="'Average Duration'">
              {{ formatDuration(overallAverageDuration) }}
            </div>
          </div>

          <div class="px-2 pt-2">
            <div class="flex items-center">
              <CircularProgressBar :completionPercentage="completionRate" />
              <div class="ml-2">
                <div class="text-md font-semibold dark:text-white">Completion Rate</div>
                <h4 class="text-[12px] dark:text-black-400/80">Percentage of completed WIN:WINs</h4>
              </div>
            </div>
            <h2 class="text-[14px] font-semibold mb-1 mt-2 dark:text-black-400">Reports</h2>

            <div v-if="activeView != 'all-time'">

              <div class="mb-2" v-if="filteredCompletedSessions.length > 0">
                <h4 class="text-[12px] dark:text-black-400">Conducted</h4>
                <div v-for="win_win in filteredCompletedSessions" :key="win_win.win_win_report_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-conducted`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: win_win.win_win_report_id } }"
                          v-tippy="`${win_win.name}`" target="_blank">
                          {{ win_win.name }}
                        </router-link>
                      </div>
                    </div>
                    <div class="ml-auto text-sm dark:text-white">
                      <span class="cursor-pointer" v-tippy="'Report Duration'">{{
      `${formatDuration(win_win.latestSessionDuration)}` }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="mb-2" v-if="filteredMissedSessions.length > 0">
                <h4 class="text-[12px] dark:text-black-400">Missed</h4>
                <div v-for="win_win in filteredMissedSessions" :key="win_win.win_win_report_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-missed`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: win_win.win_win_report_id } }"
                          v-tippy="`${win_win.name}`" target="_blank">
                          {{ win_win.name }}
                        </router-link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="mb-2" v-if="filteredOnSchedSessions.length > 0">
                <h4 class="text-[12px] dark:text-white">On-Schedule</h4>
                <div v-for="win_win in filteredOnSchedSessions" :key="win_win.win_win_report_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-On-Schedule`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: win_win.win_win_report_id } }"
                          v-tippy="`${win_win.name} on ${format(parseISO(win_win.schedule.start_date), 'MMMM dd, yyyy (EEE)')}`"
                          target="_blank">
                          {{ win_win.name }}
                        </router-link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                v-if="filteredCompletedSessions.length == 0 && filteredMissedSessions.length == 0 && filteredOnSchedSessions.length == 0"
                class="border text-gray-600 p-2 text-base text-center dark:text-black-400 dark:border-gray-600">No WIN:WINs Available</div>

            </div>
            <div v-else>
              <div class="mb-2" v-if="allTimeCompleted.length > 0">
                <h4 class="text-[12px] dark:text-white">Conducted</h4>
                <div v-for="win_win in allTimeCompleted" :key="win_win.win_win_report_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-conducted`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: win_win.win_win_report_id } }"
                          v-tippy="`${win_win.name}`" target="_blank">
                          {{ win_win.name }}
                        </router-link>
                      </div>
                    </div>
                    <div class="ml-auto text-sm dark:text-white">
                      <span class="cursor-pointer" v-tippy="'Report Duration'">
                        {{ `${timersDuration(win_win.latest_session)}`
                        }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="mb-2" v-if="allTimeMissed.length > 0">
                <h4 class="text-[12px] dark:text-white">Missed</h4>
                <div v-for="win_win in allTimeMissed" :key="win_win.win_win_report_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-missed`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: win_win.win_win_report_id } }"
                          v-tippy="`${win_win.name}`" target="_blank">
                          {{ win_win.name }}
                        </router-link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="mb-2" v-if="allTimeOnSchedule.length > 0">
                <h4 class="text-[12px] dark:text-white">On-Schedule</h4>
                <div v-for="win_win in allTimeOnSchedule" :key="win_win.win_win_report_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-On-Schedule`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: win_win.win_win_report_id } }"
                          v-tippy="`${win_win.name} on ${format(parseISO(win_win.schedule.start_date), 'MMMM dd, yyyy (EEE)')}`">
                          {{ win_win.name }}
                        </router-link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="allTimeCompleted.length == 0 && allTimeMissed.length == 0 && allTimeOnSchedule.length == 0"
                class="border text-gray-600 p-2 text-base text-center dark:text-black-400 dark:border-gray-600">No WIN:WINs Available</div>
            </div>
          </div>

        </div>
      </template>
    </Popper>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue';
import { parseISO, format, startOfDay, isBefore } from 'date-fns';

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { Schedule } from '@/types/Schedule/Schedule';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative componetns
import CircularProgressBar from './CircularProgressBar.vue'

const props = defineProps({
  winWins: {
    type: Array as PropType<WinWinReport[]>,
    required: true
  },
  referenceProps: {
    type: Object,
    default: () => ({})
  },
  sessions: {
    type: Array as PropType<Schedule[]>,
  },
  cell: {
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
  sessionCompleted: {
    type: Number,
    default: 0,
  },
  sessionTotal: {
    type: Number,
    default: 0,
  },
  completionRate: {
    type: Number,
    required: true
  }
})

const currentDate = new Date();

const completedWinWin = computed(() => {
  return props.winWins.filter((winWin) =>
    props.sessions?.some((schedule) => schedule?.scheduleable_id === winWin.win_win_report_id) &&
    winWin.status === "completed"
  );
});


const missedWinWin = computed(() => {
  const currentDate = startOfDay(new Date());
  return props.winWins.filter((winWin) =>
    winWin.status === "on-schedule" &&
    props.sessions?.some((schedule) =>
      schedule.scheduleable_id === winWin.win_win_report_id &&
      isBefore(new Date(winWin?.schedule?.start_date), currentDate)
    )
  );
});

const onSchedWinWin = computed(() => {
  return props.winWins.filter((winWin) => {
    return winWin.status === "on-schedule" &&
      props.sessions?.some((schedule) => {
        const scheduleDateTime = new Date(`${schedule.start_date}T${schedule.start_time}`);
        const isSameDate = new Date(schedule?.start_date).toDateString() === currentDate.toDateString();
        return schedule.scheduleable_id === winWin.win_win_report_id && (scheduleDateTime >= currentDate || isSameDate);
      });
  });
});


const filteredCompletedSessions = computed(() => {
  const completedWinWins = completedWinWin.value.filter(winWin => winWin.status === 'completed');
  const totalDuration = completedWinWins.reduce((sum, winWin) => {
    const session = winWin.latest_session;
    // @ts-ignore
    if (session && session.timers) {
      // @ts-ignore
      return sum + session?.timers.reduce((timerSum: any, timer: any) => timerSum + timer.time_run_in_milliseconds, 0);
    }
    return sum;
  }, 0);
  const averageDuration = completedWinWins.length > 0 ? totalDuration / completedWinWins.length : 0;
  return completedWinWins.map(winWin => {
    // @ts-ignore
    const latestSessionDuration = winWin.latest_session?.timers.reduce((timerSum: any, timer: any) => timerSum + timer.time_run_in_milliseconds, 0) || 0;

    return {
      ...winWin,
      latestSessionDuration,
      averageDuration
    };
  });
});



const filteredMissedSessions = computed(() => {
  return missedWinWin.value.map(winWin => ({
    ...winWin
  }));
});

const filteredOnSchedSessions = computed(() => {
  return onSchedWinWin.value.map(winWin => ({
    ...winWin
  }));
});

// all time here

const allTimeCompleted = computed(() => props.winWins.filter(winWin => winWin?.status === 'completed'))

const allTimeMissed = computed(() => {
  const currentDate = startOfDay(new Date());
  return props.winWins.filter((winWin) => {
    return winWin.status === 'on-schedule' && isBefore(new Date(winWin?.schedule?.start_date), currentDate);
  });
});

const allTimeOnSchedule = computed(() => {
  return props.winWins.filter((winWin) => {
    const scheduleDateTime = new Date(`${winWin?.schedule?.start_date}T${winWin?.schedule?.start_time}`);
    const isSameDate = new Date(winWin?.schedule?.start_date).toDateString() === currentDate.toDateString();
    return winWin.status === 'on-schedule' && (scheduleDateTime >= currentDate || isSameDate);
  });
});



const overallAverageDuration = computed(() => {
  if (props.activeView != 'all-time') {

    const allCompletedSessions = filteredCompletedSessions.value.flatMap((winWin: any) => winWin.latest_session);

    const totalDuration = allCompletedSessions.reduce((acc: any, session: any) => {
      return acc + session?.timers?.reduce((timerAcc: any, timer: any) => {
        return timerAcc + timer?.time_run_in_milliseconds;
      }, 0);
    }, 0);
    const totalSessions = allCompletedSessions.length;
    return totalSessions > 0 ? totalDuration / totalSessions : 0;

  } else {
    const allTimeCompletedSession = allTimeCompleted.value
    const totalDuration = allTimeCompletedSession.reduce((sum, winWin) => {
      const session = winWin?.latest_session;
      // @ts-ignore
      if (session && session.timers) {
        // @ts-ignore
        return sum + session?.timers?.reduce((timerSum: any, timer: any) => timerSum + timer.time_run_in_milliseconds, 0);
      }
      return sum;
    }, 0);

    const averageDuration = allTimeCompletedSession.length > 0 ? totalDuration / allTimeCompletedSession.length : 0;

    return allTimeCompletedSession.length > 0 ? averageDuration : 0;
  }
});


const formatDuration = (duration: any) => {
  return useDateFormatter().humanReadableTimeStringV2(duration, "0 seconds");
};

const timersDuration = (session: any) => {
  // @ts-ignore
  return formatDuration(session?.timers[0]?.time_run_in_milliseconds)
}

const formattedDateRange = computed(() => {

  if (props.activeView == 'week') {
    return format(parseISO(props.cell.date), 'dd MMMM, yyyy');
  } else if (props.activeView == 'month') {
    return `${format(parseISO(props.cell.startOfWeek), 'dd')} - ${format(parseISO(props.cell.endOfWeek), 'dd MMMM, yyyy')}`
  } else if (props.activeView == 'quarter' || props.activeView == 'year') {
    return `${format(parseISO(props.cell.startOfMonth), 'dd')} - ${format(parseISO(props.cell.endOfMonth), 'dd MMMM, yyyy')}`
  } else if (props.activeView == 'all-time') {
    return 'All Time (First To Last WIN:WIN Reports)'
  } else {
    return ''
  }
})


</script>


<style lang="scss" scoped>
.color-conducted {
  color: #4D11F6;
}

.color-inprogress {
  color: #ff8a3c;
}

.color-missed {
  color: #ff4e66;
}

.color-On-Schedule {
  color: #34d188;
}

.color-palette {
  border-radius: 3px;
}
</style>