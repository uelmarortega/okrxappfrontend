<template>
  <div>
    <div class="line-nav flex border-b relative my-5 dark:border-b-gray-600">
      <div class="relative px-3 py-2 active text-gray-800 dark:border-white dark:text-white">
        <Fa :icon="['fas', 'comment']" class="text-md mr-1 text-gray-700 dark:text-white" />
        Participation
      </div>
    </div>

    <div class="flex gap-2">
      <div class="flex flex-col items-center justify-center basis-2/5">
        <div class="relative !w-48 !h-48">
          <Doughnut :data="data" :options="options" />
        </div>
        <div class="md:flex gap-4">
          <div class="flex items-center gap-1">
            <div class="w-3 h-3 rounded-full bg-[#4D11F6] text-sm" />
            <span class="text-sm dark:text-white">{{ leaderName?.profile?.first_name }}</span>
            <span class="font-semibold dark:text-white">{{ leaderSpeakingPercentage ? leaderSpeakingPercentage : 0
              }}%</span>
          </div>
          <div class="flex items-center gap-1">
            <div class="w-3 h-3 rounded-full bg-[#f97316]" />
            <span class="text-sm dark:text-white">{{ memberName?.profile?.first_name }}</span>
            <span class="font-semibold dark:text-white">{{ memberSpeakingPercentage ? memberSpeakingPercentage : 0
              }}%</span>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-4 basis-3/5">
        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <UserAvatar :id="leader?.user_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32"
                :user="leaderName" v-if="leaderName" />
              <div class="flex flex-col">
                <div class="font-medium text-left dark:text-white">
                  {{ leaderName?.profile?.full_name }}
                </div>
                <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left dark:text-black-400">
                  Leader
                </div>
              </div>
            </div>
            <div class="flex gap-1 items-center basis-1/2">
              <div class="relative flex-1 h-3 rounded-full bg-gray-300 overflow-hidden">
                <div v-for="segment in leaderSegmentStyles" :key="'leader-' + segment.timestamp"
                  class="absolute top-0 h-full rounded-full bg-primary"
                  :style="{ left: segment.left, width: segment.width }"></div>
              </div>
              <span class="text-[14px] font-semibold dark:text-white">{{ leaderSpeakingPercentage ?
                leaderSpeakingPercentage : 0
                }}%</span>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <UserAvatar :id="member?.user_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32"
                :user="memberName" v-if="memberName" />
              <div class="flex flex-col">
                <div class="font-medium text-left dark:text-white">
                  {{ memberName?.profile?.full_name }}
                </div>
                <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left dark:text-black-400">
                  Member
                </div>
              </div>
            </div>
            <div class="flex gap-1 items-center basis-1/2">
              <div class="relative flex-1 h-3 rounded-full bg-gray-300 overflow-hidden">
                <div v-for="segment in memberSegmentStyles" :key="'member-' + segment.timestamp"
                  class="absolute top-0 h-full rounded-full bg-orange-500"
                  :style="{ left: segment.left, width: segment.width }"></div>
              </div>
              <span class="text-[14px] font-semibold dark:text-white">{{ memberSpeakingPercentage ?
                memberSpeakingPercentage : 0
                }}%</span>
            </div>
          </div>
        </div>
        <Alert icon :type="message.type as AlertType" class="rounded-md">
          {{ message.message }}
        </Alert>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { Alert } from 'flowbite-vue'
import { Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

// store
import { userStore } from '@/stores/user'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// types
import type { Session } from '@/types/Session/Session'      
import type { User } from '@/types/User/User'
import type { SessionAttendance } from '@/types/Session/SessionAttendance'
import type { AlertType } from 'flowbite-vue/components/Alert/types.js'

interface Segment {
  start: number
  end: number
}

interface TranscriptEntry {
  timestamp: string
  duration: number
  segments: Segment[]
}

interface AbsoluteSegment {
  start: number
  end: number
}

ChartJS.register(ArcElement, Tooltip, Legend)

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const participants = computed(() => sessionAttendanceStore().entries.filter((attendance: SessionAttendance) => attendance.session_id === props.session.session_id))

// leader data
const leader = computed(() => participants.value.find((attendance: SessionAttendance) => attendance.role === 'leader'))
const leaderName = computed(() => userStore().entries.find((i: User) => i.user_id === leader.value?.user_id))
const leaderTranscript = computed<TranscriptEntry[] | undefined>(() => leader.value?.transcription)

const leaderSpokenSegments = computed(() => {
  return leaderTranscript.value?.flatMap(entry =>
    entry.segments.map((segment) => ({
      timestamp: entry.timestamp,
      start: getStartTime(entry, segment.start),
      end: getStartTime(entry, segment.end),
    }))
  )
})

const leaderSegmentStyles = computed(() => {
  return leaderSpokenSegments.value?.map((segment) => {
    return {
      timestamp: segment.timestamp,
      ...segmentStyle(segment)
    }
  })
})

const leaderSpeakingPercentage = computed(() => {
  const leaderTotal = sumDuration(leaderSpokenSegments.value ?? [])
  const memberTotal = sumDuration(memberSpokenSegments.value ?? [])

  return Math.round((leaderTotal / (leaderTotal + memberTotal)) * 100)
})

// member data
const member = computed(() => participants.value.find((attendance: SessionAttendance) => attendance.role === 'member'))
const memberName = computed(() => userStore().entries.find((i: User) => i.user_id === member.value?.user_id))
const memberTranscript = computed<TranscriptEntry[] | undefined>(() => member.value?.transcription)

const memberSpokenSegments = computed(() => {
  return memberTranscript.value?.flatMap(entry =>
    entry.segments.map((segment) => ({
      timestamp: entry.timestamp,
      start: getStartTime(entry, segment.start),
      end: getStartTime(entry, segment.end),
    }))
  )
})

const memberSegmentStyles = computed(() => {
  return memberSpokenSegments.value?.map((segment) => {
    return {
      timestamp: segment.timestamp,
      ...segmentStyle(segment)
    }
  })
})

const memberSpeakingPercentage = computed(() => Math.round(100 - leaderSpeakingPercentage.value))

const message = computed(() => {
  if (!leaderSpeakingPercentage.value && !memberSpeakingPercentage.value) {
    return {
      type: 'warning',
      message: 'No data available'
    }
  }

  if (leaderSpeakingPercentage.value >= 45 && leaderSpeakingPercentage.value <= 55 &&
    memberSpeakingPercentage.value >= 45 && memberSpeakingPercentage.value <= 55) {
    return {
      type: 'success',
      message: 'Great job fostering an inclusive discussion! When team members have equal opportunities to speak, they feel more valued and engaged. Keep up the balanced participation!'
    }
  }

  if (leaderSpeakingPercentage.value > memberSpeakingPercentage.value) {
    return {
      type: 'warning',
      message: 'Team members tend to feel more valued when they have equal space to speak. Your last meeting leaned heavily on the leader\'s voice.'
    }
  }

  return {
    type: 'success',
    message: 'Team members are speaking up more than the leader—that’s a sign of psychological safety and engagement. Keep fostering this openness while gently ensuring quieter voices get space too. Great work!'
  }
})

// Calculate total range
const startTime = computed(() => Math.min(
  ...(leaderTranscript.value?.map(d => Number(d.timestamp)) ?? []),
  ...(memberTranscript.value?.map(d => Number(d.timestamp)) ?? [])
))
const endTime = computed(() => Math.max(
  ...(leaderTranscript.value?.map(d => Number(d.timestamp) + d.duration * 1000) ?? []),
  ...(memberTranscript.value?.map(d => Number(d.timestamp) + d.duration * 1000) ?? [])
))

const totalDuration = computed(() => endTime.value - startTime.value)

const data = computed(() => {
  return {
    datasets: [
      {
        backgroundColor: ['#4D11F6', '#f97316'],
        data: [leaderSpeakingPercentage.value, memberSpeakingPercentage.value]
      }
    ]
  }
})

const options = computed<any>(() => ({
  maintainAspectRatio: false,
  animation: true,
  responsive: true,
  chartArea: {
    backgroundColor: '#f3f7fa'
  },
  plugins: {
    legend: {
      position: 'bottom'
    },
    tooltip: {
      callbacks: {
        label: function (tooltipItem: any) {
          const dataIndex = tooltipItem.dataIndex;
          const value = tooltipItem.raw;

          const labels = [leaderName.value?.profile?.first_name, memberName.value?.profile?.first_name];
          return ` ${labels[dataIndex]}: ${value}`;
        }
      }
    }
  }
}))

function getStartTime(entry: TranscriptEntry, secondsFromStart: number) {
  return Number(entry.timestamp) + (secondsFromStart * 1000)
}

function segmentStyle(segment: AbsoluteSegment) {
  const left = ((segment.start - startTime.value) / totalDuration.value) * 100
  const width = ((segment.end - segment.start) / totalDuration.value) * 100
  return {
    left: `${left}%`,
    width: `${width}%`,
  }
}

function sumDuration(segments: AbsoluteSegment[]): number {
  return segments.reduce((sum, { start, end }) => sum + (end - start), 0)
}
</script>
