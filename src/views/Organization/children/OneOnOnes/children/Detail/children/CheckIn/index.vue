<template>
  <PerfectScrollbar class="!absolute w-full h-full p-4">
    <div class="container" v-if="currentSession">
      <div class="text-lg font-semibold mb-5">Team Member Check-in</div>

      <div class="mb-5">
        <div class="mb-2">Two-word Barometer</div>
        <div class="flex gap-5">
          <div class="flex-1">
            <ReleaseWord :session="currentSession" />
          </div>
          <div class="flex-1">
            <PowerWord :session="currentSession" />
          </div>
        </div>
      </div>
      <MemberFeeling class="mb-5" :session="currentSession" />
      <MemberMood class="mb-5" :session="currentSession" />
      <MemberCanDo class="mb-5" :session="currentSession" />
      <LeaderHelp class="mb-5" :session="currentSession" />
    </div>
    <div v-else class="absolute-center text-center">
      <div class="text-primary mb-3">
        <Fa :icon="['fal', 'user-check']" class="text-[50px]" />
      </div>
      <div>
        <div class="text-lg">Check-in</div>
        <div class="text-sm mb-3">
          <!-- explain what is checking in on team member. with a sentence -->
          Check-ins allow for ongoing communication between a manager and a team member, ensuring
          that they feel valued, heard, and supported.
        </div>
        <CreateSession :one-on-one="oneOnOne" />
      </div>
    </div>
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'
import { format } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { sessionStore } from '@/stores/session/session'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// relative components
import CreateSession from './components/CreateSession.vue'
import ReleaseWord from './components/ReleaseWord.vue'
import PowerWord from './components/PowerWord.vue'
import MemberFeeling from './components/MemberFeeling.vue'
import MemberMood from './components/MemberMood.vue'
import MemberCanDo from './components/MemberCanDo.vue'
import LeaderHelp from './components/LeaderHelp.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// computed
const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) => i.session_date === format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
  )
)
</script>
