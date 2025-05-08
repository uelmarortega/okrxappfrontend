<template>
  <div class="p-2">
    <div class="flex items-center justify-between gap-2">
      <div class="flex space-x-4">
        <Button class="dark:text-white dark:border-gray-600" @click="() => router.back()" size="sm" color="light" variant="light">
          <Fa :icon="['fal', 'arrow-left']" size="lg" class="text-gray-700 dark:text-white" />
          Back
        </Button>
        <h1 class="text-lg font-semibold dark:text-white">1:1 Macros</h1>
      </div>
    </div>
    <div class="flex flex-col gap-3 mt-5">
      <div class="flex items-center border rounded dark:bg-black-800 dark:border-gray-600" v-for="macro in macros" :key="macro.alias">
        <div class="px-5 py-6 border-r flex justify-center dark:border-r-gray-600">
          <component :is="macro.icon" class="w-6 h-full my-auto block"></component>
        </div>
        <div class="grow p-3">
          <div class="text-lg font-semibold dark:text-white">{{ macro.title }}</div>
          <div class="text-sm text-gray-500 dark:text-black-400">
            {{ macro.description }}
          </div>
        </div>
        <div class="pl-4 relative top-2 right-3">
          <label :for="'macro-' + macro.alias" class="relative inline-flex items-center mb-5 cursor-pointer">
            <input type="checkbox" :id="'macro-' + macro.alias" class="sr-only peer" v-model="macro.checked"
              true-value="true" false-value="false" :disabled="macro.disabled" />
            <div
              class="w-7 h-4 bg-gray-300 after:translate-x-[2px] peer-focus:outline-none peer-disabled:bg-blue-200 peer-disabled:border-blue-500 peer-focus:ring-3 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:-left-[1px] peer-checked:after:bg-white after:bg-white after:border after:rounded-full after:h-[14px] after:w-[14px] after:transition-all peer-checked:bg-blue-600">
            </div>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { markRaw, ref } from 'vue'

// components
import TeamMemberCheckInIcon from '@/components/atomic-design/atoms/icons/macro/TeamMemberCheckIn.vue'
import AgendaIcon from '@/components/atomic-design/atoms/icons/macro/Agenda.vue'
import OkrxIcon from '@/components/atomic-design/atoms/icons/macro/Okrx.vue'
import FrameworksIcon from '@/components/atomic-design/atoms/icons/macro/Frameworks.vue'
import TopPriorityIcon from '@/components/atomic-design/atoms/icons/macro/TopPriority.vue'
import CoachingLogIcon from '@/components/atomic-design/atoms/icons/macro/CoachingLog.vue'
import RoomHistoryIcon from '@/components/atomic-design/atoms/icons/macro/RoomHistory.vue'
import PowerHourIcon from '@/components/atomic-design/atoms/icons/macro/PowerHour.vue'
import TeramindIcon from '@/components/atomic-design/atoms/icons/macro/Teramind.vue'
import RetrospectiveIcon from '@/components/atomic-design/atoms/icons/macro/Retrospective.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// router
import { useRouter } from 'vue-router'

const router = useRouter()

const macros = ref([
  {
    icon: markRaw(TeamMemberCheckInIcon),
    title: 'Team Member Check-in',
    alias: 'checkin',
    description: "Get to know your team member's mood for the day",
    checked: true,
    disabled: true,
  },
  {
    icon: markRaw(AgendaIcon),
    title: 'Agenda',
    alias: 'agenda',
    description: 'List of important matters you need to discuss',
    checked: true,
    disabled: true,
  },
  {
    icon: markRaw(OkrxIcon),
    title: 'Scoreboards',
    alias: 'scoreboards',
    description: 'Goals and scoreboards to measure team members progress',
    checked: true,
    disabled: true,
  },
  {
    icon: markRaw(TopPriorityIcon),
    title: 'Task Priorities',
    alias: 'top_priorities',
    description: 'Big, medium and small things that team members must perform for the day',
    checked: true,
    disabled: false
  },
  {
    icon: markRaw(RetrospectiveIcon),
    title: 'Retrospective Statistics',
    alias: 'retro_stats',
    description: 'Displays your personals retrospective statistics based solely on your own performance data ',
    checked: true,
    disabled: false
  },
  {
    icon: markRaw(CoachingLogIcon),
    title: 'Coaching Log',
    alias: 'coaching_log',
    description: 'Tracks individual coaching sessions with structured fields for discussion topics, outcomes and follow-ups',
    checked: true,
    disabled: false
  },
  {
    icon: markRaw(FrameworksIcon),
    title: 'Frameworks',
    alias: 'frameworks',
    description: 'Available helpful frameworks visible during your session as training guide',
    checked: true,
    disabled: false
  },
  {
    icon: markRaw(PowerHourIcon),
    title: 'Power Hour',
    alias: 'power_hour',
    description: "Tracks your team member's 60-minute Power Hour productivity to minimize distractions and boost results",
    checked: true,
    disabled: false
  },
  {
    icon: markRaw(RoomHistoryIcon),
    title: '1:1 Meeting Room History',
    alias: 'room_history',
    description: "Logs and organizes historical 1:1 meeting details",
    checked: true,
    disabled: false
  },
  {
    icon: markRaw(TeramindIcon),
    title: 'Teramind',
    alias: 'teramind',
    description: "Tracks user activity: hours worked, idle time and productivity status",
    checked: true,
    disabled: false
  },
])
</script>
