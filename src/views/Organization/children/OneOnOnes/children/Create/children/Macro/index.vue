<template>
  <div>
    <h6 class="font-normal text-black dark:text-white">Macro Instructions</h6>
    <p class="text-sm mb-5 dark:text-black-400">
      Activate or de-activate macro-instruction available during your 1-on-1 meeting
    </p>
    <div class="flex flex-col rounded mb-2 hover:bg-[#F3F4F7] dark:hover:bg-black-800"
      :class="{ 'bg-gray-50 divide-y-2 divide-gray-100 hover:divide-gray-200 dark:bg-black-800 dark:divide-gray-600': macro.default_timer_in_minutes !== null }"
      v-for="(macro, index) in macros.filter((macro: Macro) => macro.is_visible)" :key="index">
      <div class="flex items-center p-3">
        <div class="p-2">
          <component :is="macro.icon" class="w-6 h-full my-auto block"></component>
        </div>
        <div class="p-2">
          <div>
            <h6 class="text-[14px] font-normal text-black dark:text-white">{{ macro.title }}</h6>
          </div>
          <p class="text-sm dark:text-black-400">{{ macro.description }}</p>
        </div>
        <div class="ml-auto pr-6">
          <Fa :icon="['fal', 'gear']" size="lg" class="text-gray-700 dark:text-black-400" />
        </div>
        <div class="pl-4 relative top-2 right-3">
          <label :for="'macro-' + macro.alias" class="relative inline-flex items-center mb-5 cursor-pointer">
            <input type="checkbox" :id="'macro-' + macro.alias" class="sr-only peer" v-model="macro.checked"
              true-value="true" false-value="false" @change="toggleEnableMacro($event, macro.alias)"
              :disabled="macro.disabled" />
            <div
              class="w-7 h-4 bg-gray-300 after:translate-x-[2px] peer-focus:outline-none peer-disabled:bg-blue-200 peer-disabled:border-blue-500 peer-focus:ring-3 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:-left-[1px] peer-checked:after:bg-white after:bg-white after:border after:rounded-full after:h-[14px] after:w-[14px] after:transition-all peer-checked:bg-blue-600">
            </div>
          </label>
        </div>
      </div>
      <div v-if="macro.default_timer_in_minutes !== null" class="px-16 py-3">
        <div class="flex items-center justify-between w-[400px]">
          <h1 class="font-medium text-[13px] text-gray-800 leading-normal dark:text-white">
            Default Timer
            <span class="text-sm text-gray-400">
              (minutes)
            </span>
          </h1>
          <input type="number"
            class="h-[33.2px] w-32 sm:text-[13px] text-gray-900 border border-gray-300 rounded-md no-focus-visible focus:ring-2 focus:ring-blue-300 disabled:text-slate-400 dark:text-white dark:border-gray-600 dark:bg-black-600"
            v-model="macro.default_timer_in_minutes" @change="updateMacroTimer($event, macro.alias)">
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import TeamMemberCheckInIcon from '@/components/atomic-design/atoms/icons/macro/TeamMemberCheckIn.vue'
import AgendaIcon from '@/components/atomic-design/atoms/icons/macro/Agenda.vue'
import OkrxIcon from '@/components/atomic-design/atoms/icons/macro/Okrx.vue'
import FrameworksIcon from '@/components/atomic-design/atoms/icons/macro/Frameworks.vue'
import TopPriorityIcon from '@/components/atomic-design/atoms/icons/macro/TopPriority.vue'
import CoachingLogIcon from '@/components/atomic-design/atoms/icons/macro/CoachingLog.vue'
import RoomHistoryIcon from '@/components/atomic-design/atoms/icons/macro/RoomHistory.vue'
import DeepWorkZoneIcon from '@/components/atomic-design/atoms/icons/macro/DeepWorkZone.vue'
import TeramindIcon from '@/components/atomic-design/atoms/icons/macro/Teramind.vue'
import RetrospectiveIcon from '@/components/atomic-design/atoms/icons/macro/Retrospective.vue'
import LinkedInLearningIcon from '@/components/atomic-design/atoms/icons/macro/LinkedInLearning.vue'

//vue
import { markRaw, watchEffect, ref, type Component } from 'vue'

//stores
import { authStore } from '@/stores/auth'

//types
type Macro = {
  icon: Component,
  title: string,
  alias: string,
  description: string,
  disabled: boolean,
  is_visible: boolean,
}

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const macros = ref()

watchEffect(() => {
  macros.value = []
  const macro_list: Macro[] = [
    {
      icon: markRaw(TeamMemberCheckInIcon),
      title: 'Team Member Check-in',
      alias: 'checkin',
      description: "Get to know your team member's mood for the day",
      disabled: true,
      is_visible: true,
    },
    {
      icon: markRaw(AgendaIcon),
      title: 'Agenda',
      alias: 'agenda',
      description: 'List of important matters you need to discuss',
      disabled: true,
      is_visible: true,
    },
    {
      icon: markRaw(OkrxIcon),
      title: 'Scoreboards',
      alias: 'scoreboards',
      description: 'Goals and scoreboards to measure team members progress',
      disabled: true,
      is_visible: true,
    },
    {
      icon: markRaw(TopPriorityIcon),
      title: 'Task Priorities',
      alias: 'top_priorities',
      description: 'Big, medium and small things that team members must perform for the day',
      disabled: false,
      is_visible: true,
    },
    {
      icon: markRaw(RetrospectiveIcon),
      title: 'Retrospective Statistics',
      alias: 'retro_stats',
      description: 'Displays your personals retrospective statistics based solely on your own performance data ',
      disabled: false,
      is_visible: true,
    },
    {
      icon: markRaw(CoachingLogIcon),
      title: 'Coaching Log',
      alias: 'coaching_log',
      description: 'Tracks individual coaching sessions with structured fields for discussion topics, outcomes and follow-ups',
      disabled: false,
      is_visible: true,
    },
    {
      icon: markRaw(FrameworksIcon),
      title: 'Frameworks',
      alias: 'frameworks',
      description: 'Available helpful frameworks visible during your session as training guide',
      disabled: false,
      is_visible: true,
    },
    {
      icon: markRaw(DeepWorkZoneIcon),
      title: 'Deep Work Zone',
      alias: 'deep_work_zone',
      description: "Tracks your team member's deep work zone productivity to minimize distractions and boost results",
      disabled: false,
      is_visible: authStore().isCurrentOrganizationGoTeam,
    },
    {
      icon: markRaw(RoomHistoryIcon),
      title: '1:1 Meeting Room History',
      alias: 'room_history',
      description: "Logs and organizes historical 1:1 meeting details",
      disabled: false,
      is_visible: true,
    },
    ...(authStore().isCurrentOrganizationGoTeam ? [
      {
        icon: markRaw(TeramindIcon),
        title: 'Teramind',
        alias: 'teramind',
        description: "Tracks user activity: hours worked, idle time and productivity status",
        disabled: false,
        is_visible: true,
      },
      {
        icon: markRaw(LinkedInLearningIcon),
        title: 'LinkedIn Learning',
        alias: 'linkedin_learning',
        description: 'View enrolled LinkedIn Learning courses',
        disabled: false,
        is_visible: true,
      },
    ] : []),
  ]
  
  for (const macro of macro_list) {
    if (props.form.macros[`${macro.alias}`]) {
      macros.value.push({
        ...macro,
        checked: props.form.macros[`${macro.alias}`].is_enabled,
        default_timer_in_minutes: props.form.macros[`${macro.alias}`].default_timer_in_minutes,
      })
    }
  }
})

function toggleEnableMacro(event: Event, alias: string) {
  props.form.macros[alias]['is_enabled'] = ((event.target as HTMLInputElement).checked)
}

function updateMacroTimer(event: Event, alias: string) {
  props.form.macros[alias]['default_timer_in_minutes'] = parseInt(((event.target as HTMLInputElement).value))
}
</script>
