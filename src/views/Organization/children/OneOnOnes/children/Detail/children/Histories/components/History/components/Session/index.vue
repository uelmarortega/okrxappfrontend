<template>
  <div class="flex border-b mb-3 p-2 items-center space-x-2 dark:border-b-gray-600">
    <div class="pr-3" @click="handleViewRecording"
      v-tippy="isSessionComplete ? 'View Session Recording' : 'Playback Unavailable'">
      <div class="p-1 px-2 rounded" :class="statusClass">
        <Fa :icon="['fas', 'play']" class="text-white text-sm" />
      </div>
    </div>

    <div class="border-l border-gray-300 pl-4 dark:border-l-gray-600">
      <div class="text-primary dark:text-white" :class="{ '!text-gray-500': session.status == 'pending' }">
        <RouterLink target="_blank" :to="sessionRedirect"
          :class="{ 'pb-4': session.status == 'pending' || session.status == 'missed' }">
          {{ formattedDate }}
        </RouterLink>
      </div>

      <div class="flex items-center mt-1 w-[300px]">
        <div class="flex w-[140px]" :class="{ '!w-[200px]': session.status == 'pending' }">
          <Fa :icon="['fas', 'clock']" class="fa-md text-primary mr-2 dark:text-white" v-if="session.status != 'pending'" />
          <Fa :icon="['fas', 'calendar-pen']" class="fa-md text-gray-500 mr-2 dark:text-white" v-if="session.status == 'pending'" />
          <div class="text-gray-600 text-sm dark:text-black-400"
            :class="{ '!text-danger': session.status == 'missed', '!text-warning': session.status == 'stopped' || session.status == 'in-progress' }"
            v-if="session.status != 'pending'">
            <div v-if="session.status != 'missed'">
              <div v-tippy="'Duration'" class="dark:text-black-400">
                {{ useDateFormatter().humanReadableTimeStringV2(milliDuration?.time_run_in_milliseconds, "--") }}
              </div>
            </div>
            <div v-if="session.status == 'missed'">no duration</div>
          </div>

          <div class="text-gray-500 text-sm dark:text-black-400" v-if="session.status == 'pending'">Filled-in but not conducted</div>
        </div>

        <div class="flex items-center ml-5" v-if="session.status != 'pending'">
          <Fa :icon="['fas', 'user']" class="fa-md text-primary mr-2 dark:text-white"
            v-if="sessionAttendances.length <= 1 && session.status != 'missed'" />
          <Fa :icon="['fas', 'user-slash']" class="fa-md text-primary mr-2 dark:text-white" v-if="session.status == 'missed'" />
          <Fa :icon="['fas', 'users']" class="fa-md text-primary mr-2 dark:text-white"
            v-if="sessionAttendances.length > 1 && session.status != 'missed'" />
          <Attendance class="mr-2 inline-block" :oneOnOneAttendance="attendance"
            v-for="attendance in sessionAttendances" :key="attendance.session_attendance_id" />
          <div class="text-danger text-sm" v-if="session.status == 'missed'">no attendees</div>
        </div>


      </div>
    </div>


    <div class="!ml-auto">
      <div class="flex">

        <div>
          <div v-if="session.status === 'in-progress'" class="__in-progress __report-status">
            In-progress
          </div>
          <div v-if="session.status === 'completed'" class="__completed __report-status">
            Conducted
          </div>
          <div v-else-if="session.status === 'stopped'" class="__draft __report-status">
            Stopped
          </div>
          <div v-else-if="session.status === 'pending'"
            class="__report-status border border-gray-500 bg-gray-300 text-gray-500 dark:border-gray-600 dark:bg-black-800">
            Pending
          </div>
          <div v-else-if="session.status === 'missed'" class="__missed __report-status">
            Missed
          </div>
        </div>

        <div v-tippy="'Export 1on1 Session'" class="ml-3 cursor-pointer dark:text-black-400 dark:hover:text-white" @click="exportSession"
          v-if="session.status != 'missed'">
          <Fa :icon="['fal', 'download']"></Fa>
        </div>

        <dropdown v-if="isAuthAbleToDelete" text="Bottom" placement="left" class="ml-3 z-20">
          <template #trigger>
            <span class="cursor-pointer px-1 dark:text-black-400 dark:hover:text-white">
              <Fa :icon="['fas', 'ellipsis-v']"></Fa>
            </span>
          </template>
          <list-group>
            <list-group-item @click="remove" class="!text-danger">
              <template #prefix>
                <Fa :icon="['fal', 'trash-alt']"></Fa>
              </template>
              Delete
            </list-group-item>
          </list-group>
        </dropdown>
      </div>

    </div>

    <!-- session recorder modal -->
    <SessionRecorderModal ref="sessionRecorderModal" :actionableData="oneOnOne" :actionableId="oneOnOne.one_on_one_id"
      :actionableType="Model.OneOnOne" :session="session" />

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { parseISO, format } from 'date-fns'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router'

// enums
import Model from '@/enum/modules/Model';

// types
import type { Session } from '@/types/Session/Session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'
import { sessionStore } from '@/stores/session/session';

// common components
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue';

// relative components
import Attendance from './components/Attendance.vue'
import SuperAdmins from '@/configs/Role/SuperAdmins';
import { authStore } from '@/stores/auth';
import TimerPurpose from '@/enum/modules/timer/TimerPurpose';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()
const emits = defineEmits(['removed'])
const route = useRoute()
const router = useRouter()

// computed
const isAuthAbleToDelete = computed(() => {
  return SuperAdmins.includes(authStore().user?.email || '')
})
const formattedDate = computed(() => {
  if (props.session.status == 'missed' || props.session.status == 'pending') {
    return format(parseISO(props.session.started_at || props.session.session_date), 'cccc, LLL do, yyyy')
  }
  else {
    return format(parseISO(props.session.started_at || props.session.session_date), 'hh:mm a, cccc, LLL do, yyyy')
  }
})

// @ts-ignore
const milliDuration = computed(() => props.session?.timers.find(i => i.timerable_id === props.session.session_id && i.purpose === TimerPurpose.Default))
const sessionAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.session_id === props.session.session_id && i.role != 'observer'))

const sessionRedirect = computed(() => {
  return { name: 'one_on_one', params: { one_on_one_id: props.session.sessionable_id }, query: { session_date: props.session.session_date, ...(route.query.trashed && { trashed: route.query.trashed }) } }
})


const isSessionComplete = computed(() =>
  props.session.status === 'completed' &&
  props.session.transcription_status === 'completed' &&
  props.session.recording_status === 'completed'
);

const statusClass = computed(() =>
  isSessionComplete.value ? 'bg-primary' : 'bg-gray-300 dark:bg-black-600'
);

const handleViewRecording = () => {
  if (isSessionComplete.value) {
    sessionRecorderModal.value?.show();
  }
};


// functions
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This can be manually restored from the database.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, delete it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return sessionStore().delete(props.session.session_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Deleted!', 'Session deleted.', 'success')
      emits('removed')
    }
  })
}

function exportSession() {
  setTimeout(() => {
    const newParams = { one_on_one_id: props.session.sessionable_id };
    const newQuery = { session_date: props.session.session_date };
    const newRouteUrl = router.resolve({ name: 'one_on_one.export_preview', params: newParams, query: newQuery }).href;

    // Open the new route in a new tab
    window.open(newRouteUrl, '_blank');
  }, 500);
}

</script>

<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  width: 100px;

  &.__pending {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }

  &.__draft {
    color: #ffa953;
    border: 1px solid #ffa953;
    background-color: #ffa95333;
  }

  &.__in-progress {
    color: #ffa953;
    border: 1px solid #ffa953;
    background-color: #ffa95333;
  }


  &.__missed {
    color: #ff4e66;
    border: 1px solid #ff4e66;
    background-color: #ffa95333;
  }

  &.__completed {
    color: #4D11F6;
    border: 1px solid #4D11F6;
    background-color: #4d11f62e;
  }

  .dark &.__completed {
    color: #ffffff
  }
}
</style>
