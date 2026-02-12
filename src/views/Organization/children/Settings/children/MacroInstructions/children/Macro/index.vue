<template>
  <div class="p-2">
    <div class="flex items-center justify-between gap-2">
      <div class="flex space-x-4">
        <Button class="dark:text-white dark:border-gray-600" @click="() => router.back()" size="sm" color="light"
          variant="light">
          <Fa :icon="['fal', 'arrow-left']" size="lg" class="text-gray-700 dark:text-white" />
          Back
        </Button>
        <h1 class="text-lg font-semibold dark:text-white">1:1 Macros</h1>
      </div>
    </div>
    <div class="flex flex-col gap-3 mt-5">
      <div class="flex items-center border rounded dark:bg-black-800 dark:border-gray-600" v-for="macro in macros.filter((macro) => macro.is_visible)"
        :key="macro.alias">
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
              true-value="true" false-value="false" :disabled="macro.disabled"
              @change="toggleEnableMacro(macro.details, $event)" />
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
import { computed, markRaw, onMounted, ref } from 'vue'

// components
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
import Button from '@/components/atomic-design/atoms/Button.vue'

// router
import { useRouter } from 'vue-router'
import { macrosStore } from '@/stores/macro/macros'
import { authStore } from '@/stores/auth'

// types
import type { Macro } from '@/types/Macro/Macro'

// enums
import MacroName from '@/enum/modules/macro/MacroName'

const router = useRouter()

const organization_macros = ref<Macro[]>([])
let abort_controller: AbortController

const macros = computed(() => [
  {
    icon: markRaw(TeamMemberCheckInIcon),
    title: 'Team Member Check-in',
    alias: 'checkin',
    description: "Get to know your team member's mood for the day",
    checked: true,
    disabled: true,
    is_visible: true,
  },
  {
    icon: markRaw(AgendaIcon),
    title: 'Agenda',
    alias: 'agenda',
    description: 'List of important matters you need to discuss',
    checked: true,
    disabled: true,
    is_visible: true,
  },
  {
    icon: markRaw(OkrxIcon),
    title: 'Scoreboards',
    alias: 'scoreboards',
    description: 'Goals and scoreboards to measure team members progress',
    checked: true,
    disabled: true,
    is_visible: true,
  },
  {
    icon: markRaw(TopPriorityIcon),
    title: 'Task Priorities',
    alias: 'top_priorities',
    description: 'Big, medium and small things that team members must perform for the day',
    checked: organization_macros.value.find((i) => i.name === MacroName.top_priorities)?.is_enabled === true,
    details: organization_macros.value.find((i) => i.name === MacroName.top_priorities),
    disabled: false,
    is_visible: true,
  },
  {
    icon: markRaw(RetrospectiveIcon),
    title: 'Retrospective Statistics',
    alias: 'retro_stats',
    description: 'Displays your personals retrospective statistics based solely on your own performance data ',
    checked: organization_macros.value.find((i) => i.name === MacroName.retro_stats)?.is_enabled === true,
    details: organization_macros.value.find((i) => i.name === MacroName.retro_stats),
    disabled: false,
    is_visible: true,
  },
  {
    icon: markRaw(CoachingLogIcon),
    title: 'Coaching Log',
    alias: 'coaching_log',
    description: 'Tracks individual coaching sessions with structured fields for discussion topics, outcomes and follow-ups',
    checked: organization_macros.value.find((i) => i.name === MacroName.coaching_log)?.is_enabled === true,
    details: organization_macros.value.find((i) => i.name === MacroName.coaching_log),
    disabled: false,
    is_visible: true,
  },
  {
    icon: markRaw(FrameworksIcon),
    title: 'Frameworks',
    alias: 'frameworks',
    description: 'Available helpful frameworks visible during your session as training guide',
    checked: organization_macros.value.find((i) => i.name === MacroName.frameworks)?.is_enabled === true,
    details: organization_macros.value.find((i) => i.name === MacroName.frameworks),
    disabled: false,
    is_visible: true,
  },
  {
    icon: markRaw(DeepWorkZoneIcon),
    title: 'Deep Work Zone',
    alias: 'deep_work_zone',
    description: "Tracks your team member's deep work zone productivity to minimize distractions and boost results",
    checked: organization_macros.value.find((i) => i.name === MacroName.deep_work_zone)?.is_enabled === true,
    details: organization_macros.value.find((i) => i.name === MacroName.deep_work_zone),
    disabled: false,
    is_visible: authStore().isCurrentOrganizationGoTeam,
  },
  {
    icon: markRaw(RoomHistoryIcon),
    title: '1:1 Meeting Room History',
    alias: 'room_history',
    description: "Logs and organizes historical 1:1 meeting details",
    checked: organization_macros.value.find((i) => i.name === MacroName.room_history)?.is_enabled === true,
    details: organization_macros.value.find((i) => i.name === MacroName.room_history),
    disabled: false,
    is_visible: true,
  },
  {
    icon: markRaw(TeramindIcon),
    title: 'Teramind',
    alias: 'teramind',
    description: "Tracks user activity: hours worked, idle time and productivity status",
    checked: organization_macros.value.find((i) => i.name === MacroName.teramind)?.is_enabled === true,
    details: organization_macros.value.find((i) => i.name === MacroName.teramind),
    disabled: false,
    is_visible: authStore().isCurrentOrganizationGoTeam,
  },
  {
    icon: markRaw(LinkedInLearningIcon),
    title: 'LinkedIn Learning',
    alias: 'linkedin_learning',
    description: 'View enrolled LinkedIn Learning courses',
    checked: organization_macros.value.find((i) => i.name === MacroName.linkedin_learning)?.is_enabled === true,
    details: organization_macros.value.find((i) => i.name === MacroName.linkedin_learning),
    disabled: false,
    is_visible: authStore().isCurrentOrganizationGoTeam,
  },
])

function fetchMacros() {
  macrosStore().get({
    params: {
      organization_id: authStore().currentOrganization?.organization_id,
      macroable_id: '',
      macroable_type: '',
      not_paginated: true,
    }
  })
    .then((data) => {
      organization_macros.value = data.data
    })
}

function toggleEnableMacro(macro: Macro | undefined, event: Event) {
  if (!macro) return

  if (abort_controller) {
    abort_controller.abort()
  }
  
  abort_controller = new AbortController()

  const is_enabled = ((event.target as HTMLInputElement).checked)

  macrosStore().patch(
    macro.macro_id,
    new Form({
      is_enabled: is_enabled
    }),
    abort_controller,
    true
  ).then(() => {
    toast.success('Successfully updated macro', {
      position: 'top-right',
    })
  }).catch(() => {
    toast.error('Something went wrong. Please try again.', {
      position: 'top-right',
    })
  })
}

onMounted(() => {
  fetchMacros()
})
</script>
