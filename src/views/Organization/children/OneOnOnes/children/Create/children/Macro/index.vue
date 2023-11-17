<template>
  <div>
    <h6 class="font-normal text-black">Macro Instructions</h6>
    <p class="text-sm mb-5">
      Activate or de-activate macro-instruction available during your 1-on-1 meeting
    </p>
    <!-- <div class="flex items-center h-12 rounded mb-5 hover:bg-[#F3F4F7]" v-for="(macro, index) in macros" :key="index">
      <div class="p-2">
        <component :is="macro.icon" class="w-6 h-full my-auto block"></component>
      </div>
      <div class="p-2">
        <div>
          <h6 class="text-[14px] font-normal text-black">{{ macro.title }}</h6>
        </div>
        <p class="text-sm">{{ macro.description }}</p>
      </div>
      <div class="ml-auto pr-6">
        <Fa :icon="['fal', 'gear']" size="lg" class="text-gray-700" />
      </div>
      <div class="pl-4 relative top-2 right-3">
        <label class="relative inline-flex items-center mb-5 cursor-pointer">
          <input type="checkbox" class="sr-only peer" v-model="macro.checked" :disabled="macro.disabled" />
          <div
            class="w-7 h-4 bg-gray-300 after:translate-x-[2px] peer-focus:outline-none peer-disabled:bg-blue-200 peer-disabled:border-blue-500 peer-focus:ring-3 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:-left-[1px] peer-checked:after:bg-white after:bg-white after:border after:rounded-full after:h-[14px] after:w-[14px] after:transition-all peer-checked:bg-blue-600">
          </div>
        </label>
      </div>
    </div> -->
  </div>
</template>

<script setup lang="ts">
//components
import TeamMemberCheckInIcon from '@/components/atomic-design/atoms/icons/macro/TeamMemberCheckIn.vue'
import AgendaIcon from '@/components/atomic-design/atoms/icons/macro/Agenda.vue'
import OkrxIcon from '@/components/atomic-design/atoms/icons/macro/Okrx.vue'
import ClearAPathIcon from '@/components/atomic-design/atoms/icons/macro/ClearAPath.vue'
import FrameworksIcon from '@/components/atomic-design/atoms/icons/macro/Frameworks.vue'
import TopPrioritytIcon from '@/components/atomic-design/atoms/icons/macro/TopPriority.vue'
import CoachingHistoryIcon from '@/components/atomic-design/atoms/icons/macro/CoachingHistory.vue'
import RoomHistoryIcon from '@/components/atomic-design/atoms/icons/macro/RoomHistory.vue'
import KeepNotesIcon from '@/components/atomic-design/atoms/icons/macro/KeepNotes.vue'

//vue
import { markRaw, ref, toRefs } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

// let macrosCheck = toRefs(props.form.macros)

// const macros = ref([
//   {
//     icon: markRaw(TeamMemberCheckInIcon),
//     title: 'Team Member Check-in',
//     description: "Get to know your team member's mood for the day",
//     checked: macrosCheck.checkin,
//     disabled: false
//   },
//   {
//     icon: markRaw(AgendaIcon),
//     title: 'Agenda',
//     description: 'List of important matters you need to discuss',
//     checked: macrosCheck.agenda,
//     disabled: false
//   },
//   {
//     icon: markRaw(OkrxIcon),
//     title: 'Scoreboards',
//     description: 'Goals and scoreboards to measure team members progress',
//     checked: macrosCheck.scoreboards,
//     disabled: false
//   },
//   {
//     icon: markRaw(ClearAPathIcon),
//     title: 'Clear-a-Path',
//     description: 'Tasks that needs to be performed to solve someone else roadblock',
//     checked: macrosCheck.clear_a_path,
//     disabled: false
//   },
//   {
//     icon: markRaw(FrameworksIcon),
//     title: 'Frameworks',
//     description: 'Available helpful frameworks visible during your session as training guide',
//     checked: macrosCheck.frameworks,
//     disabled: false
//   },
//   {
//     icon: markRaw(TopPrioritytIcon),
//     title: 'Top Priority',
//     description: 'Big, medium and small things that team members must perform for the day',
//     checked: macrosCheck.top_priorities,
//     disabled: false
//   },
//   {
//     icon: markRaw(CoachingHistoryIcon),
//     title: 'Coaching History',
//     description: 'Helping your team member to unlock their personal potential',
//     checked: macrosCheck.coaching,
//     disabled: false
//   },
//   {
//     icon: markRaw(RoomHistoryIcon),
//     title: 'Room History',
//     description: 'Review and refer to your previous sessions',
//     checked: macrosCheck.room_history,
//     disabled: true
//   },
//   {
//     icon: markRaw(KeepNotesIcon),
//     title: 'Keep Notes',
//     description: 'Allow participants to take down notes during the meeting',
//     checked: macrosCheck.notes,
//     disabled: true
//   }
// ])
</script>
