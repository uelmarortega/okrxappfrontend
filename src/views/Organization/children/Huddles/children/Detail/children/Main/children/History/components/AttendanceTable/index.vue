<template>
  <div class="bg-white rounded dark:bg-black-700/50 dark:text-white">
    <div class="p-4">
      <div>
        <div class="flex items-center space-x-2 mb-2">
          <div class="font-semibold dark:text-black-400">Team Members</div> <span
            class="text-xs font-semibold bg-gray-200 p-2 py-1 rounded dark:bg-black-800">{{
              memberHuddleUsers.length
            }}</span>
        </div>
        <PerfectScrollbar ref="scrollbar" :options="{ wheelPropagation: false, suppressScrollX: true }"
          class="max-h-[500px]">
          <!-- <div v-for="(item, index) in memberHuddleUsers" :key="item.user_id || index"> -->
          <div v-for="(item, attendance) in sessionAttendancesMember" :key="item.session_attendance_id || attendance">
            <div class="border rounded text-base py-2 px-4 my-2 dark:border-gray-600">
              <Participant :sessionAttendance="item" />
            </div>
          </div>
          <!-- </div> -->
        </PerfectScrollbar>
      </div>

      <div class="mt-5">
        <div class="flex items-center space-x-2 mb-2">
          <div class="font-semibold">Observers</div> <span class="text-xs font-semibold bg-gray-200 p-2 py-1 rounded dark:bg-black-800">{{
              observerHuddleUsers.length
            }}</span>
        </div>
        <!-- <div v-for="(item, index) in observerHuddleUsers" :key="item.user_id || index"> -->
        <div v-for="(item, attendance) in sessionAttendancesObserver" :key="item.session_attendance_id || attendance">
          <div class="border rounded text-base py-2 px-4 my-2 dark:border-gray-600">
            <Participant :sessionAttendance="item" />
          </div>
        </div>
        <!-- </div> -->
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance';
import { huddleUserStore } from '@/stores/huddle/huddle_user'

// types
import type { Session } from '@/types/Session/Session';


// relative components
import Participant from './components/Participant.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})


// computed
const sessionAttendancesMember = computed(() => sessionAttendanceStore().entries.filter(i => i.session_id === props.session.session_id && i.role != 'observer'))
const sessionAttendancesObserver = computed(() => sessionAttendanceStore().entries.filter(i => i.session_id === props.session.session_id && i.role == 'observer'))

const huddleUsers = computed(() =>
  huddleUserStore().entries.filter((i: any) => i.huddle_id == props.session.sessionable_id).sort((a: any, b: any) => a.order - b.order)
)

const memberHuddleUsers: any = computed(() => huddleUsers.value.filter((i: any) => i.role != 'observer'))
const observerHuddleUsers: any = computed(() => huddleUsers.value.filter((i: any) => i.role == 'observer'))

</script>