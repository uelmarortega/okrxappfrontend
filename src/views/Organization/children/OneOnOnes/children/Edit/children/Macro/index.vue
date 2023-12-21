<template>
  <div>
    <h6 class="font-normal text-black">Macro Instructions</h6>
    <p class="text-sm mb-5">
      Activate or de-activate macro-instruction available during your 1-on-1 meeting
    </p>
    <div class="flex items-center h-12 rounded mb-5 hover:bg-[#F3F4F7]" v-for="(macro, index) in macros" :key="index">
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
          <input type="checkbox" class="sr-only peer" :value="macro.checked" v-model="macro.checked"
            @change="handleChange($event, macro.alias)" :disabled="macro.disabled" />
          <div
            class="w-7 h-4 bg-gray-300 after:translate-x-[2px] peer-focus:outline-none peer-disabled:bg-blue-200 peer-disabled:border-blue-500 peer-focus:ring-3 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:-left-[1px] peer-checked:after:bg-white after:bg-white after:border after:rounded-full after:h-[14px] after:w-[14px] after:transition-all peer-checked:bg-blue-600">
          </div>
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import TeamMemberCheckInIcon from '@/components/atomic-design/atoms/icons/macro/TeamMemberCheckIn.vue'
import AgendaIcon from '@/components/atomic-design/atoms/icons/macro/Agenda.vue'
import OkrxIcon from '@/components/atomic-design/atoms/icons/macro/Okrx.vue'
import ClearAPathIcon from '@/components/atomic-design/atoms/icons/macro/ClearAPath.vue'
import FrameworksIcon from '@/components/atomic-design/atoms/icons/macro/Frameworks.vue'
import TopPriorityIcon from '@/components/atomic-design/atoms/icons/macro/TopPriority.vue'
import CoachingHistoryIcon from '@/components/atomic-design/atoms/icons/macro/CoachingHistory.vue'
import RoomHistoryIcon from '@/components/atomic-design/atoms/icons/macro/RoomHistory.vue'
import KeepNotesIcon from '@/components/atomic-design/atoms/icons/macro/KeepNotes.vue'

//utils
import { markRaw, onBeforeMount, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useToast } from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-bootstrap.css'

//type
import { macrosStore } from '@/stores/macro/macros'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const toast = useToast()
const route = useRoute()
const macros = ref()

onBeforeMount(() => {
  macros.value = [
    {
      icon: markRaw(TeamMemberCheckInIcon),
      title: 'Team Member Check-in',
      alias: 'checkin',
      description: "Get to know your team member's mood for the day",
      checked: props.form.macros.checkin,
      disabled: false
    },
    {
      icon: markRaw(AgendaIcon),
      title: 'Agenda',
      alias: 'agenda',
      description: 'List of important matters you need to discuss',
      checked: props.form.macros.agenda,
      disabled: false
    },
    {
      icon: markRaw(OkrxIcon),
      title: 'Scoreboards',
      alias: 'scoreboards',
      description: 'Goals and scoreboards to measure team members progress',
      checked: props.form.macros.scoreboards,
      disabled: false
    },
    {
      icon: markRaw(ClearAPathIcon),
      title: 'Clear-a-Path',
      alias: 'clear_a_path',
      description: 'Tasks that needs to be performed to solve someone else roadblock',
      checked: props.form.macros.clear_a_path,
      disabled: false
    },
    {
      icon: markRaw(FrameworksIcon),
      title: 'Frameworks',
      alias: 'frameworks',
      description: 'Available helpful frameworks visible during your session as training guide',
      checked: props.form.macros.frameworks,
      disabled: false
    },
    {
      icon: markRaw(TopPriorityIcon),
      title: 'Top Priority',
      alias: 'top_priorities',
      description: 'Big, medium and small things that team members must perform for the day',
      checked: props.form.macros.top_priorities,
      disabled: false
    },
    {
      icon: markRaw(CoachingHistoryIcon),
      title: 'Coaching History',
      alias: 'coaching',
      description: 'Helping your team member to unlock their personal potential',
      checked: props.form.macros.coaching,
      disabled: false
    },
    {
      icon: markRaw(RoomHistoryIcon),
      title: 'Room History',
      alias: 'room_history',
      description: 'Review and refer to your previous sessions',
      checked: props.form.macros.room_history,
      disabled: true
    },
    {
      icon: markRaw(KeepNotesIcon),
      title: 'Keep Notes',
      alias: 'notes',
      description: 'Allow participants to take down notes during the meeting',
      checked: props.form.macros.notes,
      disabled: true
    }
  ]
})

function handleChange(event: Event, alias: string) {
  const is_enabled = ((event.target as HTMLInputElement).value === "true")

  macrosStore().post(
    new Form({
      macroable_id: Number(route.params.one_on_one_id),
      macroable_type: 'one_on_one',
      name: alias,
      is_enabled: is_enabled
    })
  ).then(() => {
    props.form.macros[alias] = is_enabled
    toast.success('Macro Updated', {
      position: 'top-right',
    })
  }).catch(() => {
    toast.error('Something went wrong.', {
      position: 'top-right',
    })
  })
}
</script>
