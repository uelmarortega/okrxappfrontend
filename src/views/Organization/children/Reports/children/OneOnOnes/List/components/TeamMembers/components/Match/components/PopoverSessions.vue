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
                <h4 class="text-[12px] dark:text-black-400/80">Percentage of completed sessions</h4>
              </div>
            </div>
            <h2 class="text-[14px] font-semibold mb-1 mt-2 dark:text-black-400">Sessions</h2>

            <div v-if="activeView != 'all-time'">
              <div class="mb-2" v-if="filteredCompletedSessions.length > 0">
                <h4 class="text-[12px] dark:text-black-400">Conducted</h4>
                <div v-for="one_on_one in filteredCompletedSessions" :key="one_on_one.one_on_one_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-conducted`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'one_on_one.main', params: { one_on_one_id: one_on_one.one_on_one_id } }"
                          v-tippy="`${one_on_one.name}`" target="_blank">
                          {{ one_on_one.name }}
                        </router-link>
                      </div>
                    </div>
                    <div class="ml-auto text-sm dark:text-white">{{ `${one_on_one.sessions.length} ${one_on_one.sessions.length > 1 ?
      'sessions' :
      'session'} ` }} <span class="cursor-pointer" v-tippy="'Session Duration'">{{
      `(${formatDuration(one_on_one.averageDuration)})` }}</span></div>
                  </div>
                </div>
              </div>

              <div v-if="filteredMissedSessions.length > 0">
                <h4 class="text-[12px] dark:text-black-400">Missed</h4>
                <div v-for="one_on_one in filteredMissedSessions" :key="one_on_one.one_on_one_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-missed`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'one_on_one.main', params: { one_on_one_id: one_on_one.one_on_one_id } }"
                          v-tippy="`${one_on_one.name}`" target="_blank">
                          {{ one_on_one.name }}
                        </router-link>
                      </div>
                    </div>
                    <div class="ml-auto text-sm dark:text-white">{{ `${one_on_one.sessions.length} ${one_on_one.sessions.length > 1 ?
      'sessions' :
      'session'} ` }} </div>
                  </div>
                </div>
              </div>

              <div v-if="filteredCompletedSessions.length == 0 && filteredMissedSessions.length == 0"
                class="border text-gray-600 p-2 text-base text-center dark:text-black-400 dark:border-gray-600">No Sessions Available</div>
            </div>

            <div v-else>
              <div class="mb-2" v-if="filteredCompletedSessions > 0">
                <h4 class="text-[12px] dark:text-black-400">Conducted</h4>
                <div v-for="one_on_one in oneOnOnes" :key="one_on_one.one_on_one_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-conducted`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'one_on_one.main', params: { one_on_one_id: one_on_one.one_on_one_id } }"
                          v-tippy="`${one_on_one.name}`" target="_blank">
                          {{ one_on_one.name }}
                        </router-link>
                      </div>
                    </div>
                    <div class="ml-auto text-sm dark:text-white">{{ `${one_on_one.completed_one_on_one_sessions_count}
                      ${one_on_one.completed_one_on_one_sessions_count > 1 ?
        'sessions' :
        'session'} ` }}
                      <span class="cursor-pointer" v-tippy="'Session Duration'">{{
      `(${formatDuration(one_on_one.average_session_duration)})` }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="filteredMissedSessions > 0">
                <h4 class="text-[12px] dark:text-black-400">Missed</h4>
                <div v-for="one_on_one in oneOnOnes" :key="one_on_one.one_on_one_id">
                  <div class="flex items-center py-1">
                    <Fa :icon="['fas', 'square']" :class="`text-[16px] color-missed`" />
                    <div class="flex items-center text-sm font-semibold ml-1">
                      <div class="inline-block text-ellipsis whitespace-nowrap overflow-hidden w-[200px] dark:text-white">
                        <router-link
                          :to="{ name: 'one_on_one.main', params: { one_on_one_id: one_on_one.one_on_one_id } }"
                          v-tippy="`${one_on_one.name}`" target="_blank">
                          {{ one_on_one.name }}
                        </router-link>
                      </div>
                    </div>
                    <div class="ml-auto text-sm dark:text-white">{{ `${one_on_one.missed_one_on_one_sessions_count}
                      ${one_on_one.missed_one_on_one_sessions_count > 1 ?
                      'sessions' :
                      'session'} ` }} </div>
                  </div>
                </div>
              </div>
              <div v-if="filteredCompletedSessions == 0 && filteredMissedSessions == 0"
                class="border text-gray-600 p-2 text-base text-center dark:text-black-400 dark:border-gray-600">No Sessions Available</div>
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
import { parseISO, format } from 'date-fns';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative componetns
import CircularProgressBar from './CircularProgressBar.vue'

interface ExtendedOneOnOne extends OneOnOne {
  completed_one_on_one_sessions_count: number;
  missed_one_on_one_sessions_count: number;
  average_session_duration: number;
}

const props = defineProps({
  oneOnOnes: {
    type: Array as PropType<ExtendedOneOnOne[]>,
    required: true
  },
  referenceProps: {
    type: Object,
    default: () => ({})
  },
  sessions: {
    type: Array,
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
  completionRate: {
    type: Number,
    required: true
  }
})

const filteredCompletedSessions = computed((): any => {
  if (props.activeView != 'all-time') {
    const completedSessions = props.sessions?.filter((session: any) => session.status === 'completed');

    return props.oneOnOnes
      .map((oneOnOne: any) => {
        const filteredSessions = oneOnOne?.sessions?.filter((session: any) =>
          completedSessions?.some((completedSession: any) => completedSession.session_id === session.session_id)
        );

        const totalDuration = filteredSessions.reduce((acc: any, session: any) => {
          const sessionDuration = session.timers.reduce((timerAcc: any, timer: any) => {
            return timerAcc + timer.time_run_in_milliseconds;
          }, 0);
          return acc + sessionDuration;
        }, 0);

        const averageDuration = filteredSessions.length > 0 ? totalDuration / filteredSessions.length : 0;

        return {
          ...oneOnOne,
          sessions: filteredSessions,
          averageDuration,
        };
      })
      .filter(oneOnOne => oneOnOne.sessions.length > 0);
  } else {
    return props.oneOnOnes.reduce((total, oneOnOne) => {
      return total + (oneOnOne.completed_one_on_one_sessions_count || 0);
    }, 0);
  }
});


const filteredMissedSessions = computed((): any => {
  if (props.activeView != 'all-time') {
    const completedSessions = props.sessions?.filter((session: any) => session.status === 'missed');

    return props.oneOnOnes
      .map((oneOnOne: any) => ({
        ...oneOnOne,
        sessions: oneOnOne.sessions?.filter((session: any) =>
          completedSessions?.some((completedSession: any) => completedSession.session_id === session.session_id)
        ),
      }))
      .filter(oneOnOne => oneOnOne.sessions.length > 0);
  } else {
    return props.oneOnOnes.reduce((total, oneOnOne) => {
      return total + (oneOnOne.missed_one_on_one_sessions_count || 0);
    }, 0);
  }
});

const overallAverageDuration = computed(() => {
  if (props.activeView != 'all-time') {
    const allCompletedSessions = filteredCompletedSessions.value.flatMap((oneOnOne: any) => oneOnOne.sessions);
    const totalDuration = allCompletedSessions.reduce((acc: any, session: any) => {
      return acc + session.timers.reduce((timerAcc: any, timer: any) => {
        return timerAcc + timer.time_run_in_milliseconds;
      }, 0);
    }, 0);
    const totalSessions = allCompletedSessions.length;
    return totalSessions > 0 ? totalDuration / totalSessions : 0;
  } else {
    const totalDuration = props.oneOnOnes.reduce((acc: any, oneOnOne: any) => {
      return acc + oneOnOne.average_session_duration;
    }, 0);
    const totalSessions = props.oneOnOnes.length;
    return totalSessions > 0 ? totalDuration / totalSessions : 0;
  }
});


const formatDuration = (duration: any) => {
  return useDateFormatter().humanReadableTimeStringV2(duration, "--");
};

const formattedDateRange = computed(() => {

  if (props.activeView == 'week') {
    return format(parseISO(props.cell.date), 'dd MMMM, yyyy');
  } else if (props.activeView == 'month') {
    return `${format(parseISO(props.cell.startOfWeek), 'dd')} - ${format(parseISO(props.cell.endOfWeek), 'dd MMMM, yyyy')}`
  } else if (props.activeView == 'quarter' || props.activeView == 'year') {
    return `${format(parseISO(props.cell.startOfMonth), 'dd')} - ${format(parseISO(props.cell.endOfMonth), 'dd MMMM, yyyy')}`
  } else if (props.activeView == 'all-time') {
    return 'All Time (First - Last 1:1s)'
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


.color-palette {
  border-radius: 3px;
}
</style>