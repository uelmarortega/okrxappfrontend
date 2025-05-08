<template>
  <Popper ref="popper" trigger="hover" placement="top">
    <template #trigger>
      <slot />
    </template>

    <template #default>
      <div class="w-[200px] px-2 py-2 rounded">
        <div class="text-left">
          <!-- @vue-ignore -->
          <UserAvatar class="inline-block mr-1 rounded-full hover:ring-2 hover:ring-green-300"
            v-for="participant in participants" :key="participant.user_id" :user="participant.user" :size="32" v-tippy="{
              content: `<span class='capitalize text-sm'>${participant.user.profile?.full_name} </br>(${participant.user.profile?.role}) </span>`,
              placement: 'top'
            }" />
        </div>
        <div v-if="day?.one_on_one_session?.status == 'in-progress'">
          <span class="text-warning">IN-PROGRESS</span>
        </div>
        <div v-else-if="day?.one_on_one_session?.status == 'completed'">
          <span class="dark:text-white">Duration: {{
              day?.one_on_one_session?.timers.filter((i: any) => i.timerable_id ===
                day?.one_on_one_session?.session_id)[0]?.time_run_in_milliseconds === 0 ?
                '--' : useDateFormatter().humanReadableTimeStringV2(day?.one_on_one_session?.timers.filter((i: any) =>
                  i.timerable_id ===
                  day?.one_on_one_session?.session_id)[0]?.time_run_in_milliseconds)
            }}</span>
        </div>
        <div v-else-if="day?.one_on_one_session?.status == 'paused'" class="text-danger text-center">PAUSED</div>
        <div v-else-if="day?.one_on_one_session?.status == 'missed'" class="text-danger text-center">MISSED</div>
      </div>
    </template>
  </Popper>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// store
import { sessionAttendanceStore } from '@/stores/session/session_attendance';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  day: {
    type: Object,
    required: true
  },
})

// state
// @ts-ignore
const participants = computed(() => sessionAttendanceStore().entries.filter(i => i.session_id == props.day?.one_on_one_session?.session_id))
</script>