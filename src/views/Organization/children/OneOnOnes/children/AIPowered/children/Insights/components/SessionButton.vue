<template>

  <!-- for leader view only -->
  <IntroductionTemplateModal ref="introductionTemplateModal" :userMember="userMember" :session="session" @startSession="startSession()" />

  <div class="relative inline-block"
    v-if="oneOnOneUser.role == OneOnOneUserRole.Leader && session.status != SessionStatus.InProgress && session.status != SessionStatus.Completed">
    <!-- <button @click="templateSelection" type="button" :class="[
      'px-3 py-2 text-base font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300',
      'text-white border border-[#4D11F6] bg-[linear-gradient(110deg,#4D11F6,45%,#0f4acb,55%,#4D11F6)] bg-[length:200%_100%] animate-shimmer'
    ]">
      <span>Proceed to Session</span>
      <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
    </button>

    <SessionPopupInfo description="Click the button above to start the session!" v-if="isVisible">
      <template #icon>
        <Fa :icon="['fal', 'chevron-up']" class="text-white relative inline-flex h-3 w-3" @click="hidePopover"
          v-tippy="'Close'" />
      </template>
    </SessionPopupInfo> -->

    <Button @click="templateSelection" variant="primary" class="rounded-md">
      <div class="flex items-center">
          <span>Proceed to Introduction Templates</span>
          <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
      </div>
    </Button>


  </div>

  <div v-else-if="session.status == SessionStatus.Completed">
    <span class="text-lg border border-success text-success inline-blockS rounded py-1 px-2">
      <Fa :icon="['fal', 'check-circle']" class="mr-1" />
      Session Completed
    </span>
    <!-- redo btn -->
    <button v-if="oneOnOneUser.role == OneOnOneUserRole.Leader" @click="startSession(true)" v-tippy="'Redo Session'"
      class="text-lg text-warning ml-3">
      <Fa :icon="['fas', 'redo']" class="mr-1" />
    </button>
  </div>
  <!-- apply the animate-shimmer but with bg-warning -->
  <div class="relative inline-block"
    v-else-if="session.status == SessionStatus.InProgress">
    <button @click="joinSession" type="button" :class="[
      'px-3 py-2 text-base font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300',
      'text-white bg-warning border border-[#FFA500] bg-[linear-gradient(110deg,#FFA500,45%,#FFD700,55%,#FFA500)] bg-[length:200%_100%] animate-shimmer'
    ]">
      <span>Proceed to Session</span>
      <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
    </button>

    <SessionPopupInfo description="Click the button above to proceed with the session!" v-if="isVisible">
      <template #icon>
        <Fa :icon="['fal', 'chevron-up']" class="text-white relative inline-flex h-3 w-3" @click="hidePopover"
          v-tippy="'Close'" />
      </template>
    </SessionPopupInfo>
  </div>

  <div v-else-if="session.status == SessionStatus.Pending && oneOnOneUser.role == OneOnOneUserRole.Member"
    class="bg-gray-100 p-3 rounded text-gray-700 border flex dark:bg-primary dark:border-gray-600 dark:text-white">
    <div class="mr-3 flex items-center">
      Please wait for the leader to start the
      session
    </div>

    <div class="flex items-center space-x-0.5">
      <div class="bg-gray-700 rounded-full h-1 w-1 animate-appear dark:bg-white"></div>
      <div class="bg-gray-700 rounded-full h-1 w-1 animate-appear animation-delay-600 dark:bg-white"></div>
      <div class="bg-gray-700 rounded-full h-1 w-1 animate-appear animation-delay-1200 dark:bg-white"></div>
    </div>
  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { ref, type PropType, computed } from 'vue';
import { useRouter } from 'vue-router';

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus';

// stores
import { sessionStore } from '@/stores/session/session';
import { authStore } from '@/stores/auth';

// types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { Session } from '@/types/Session/Session';
import { videoRoomStore } from '@/stores/video_room/video_room';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';
import type { User } from '@/types/User/User';


// common components
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import SessionPopupInfo from './SessionPopupInfo.vue';
import IntroductionTemplateModal from './Generated/components/IntroductionTemplateModal/index.vue';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
    required: true
  },
  userMember: {
    type: Object as PropType<User>,
    required: true
  },
})

const router = useRouter()
const isVisible = ref(true)

const preMeetingInsightStatus = computed(() => props.session?.meta?.pre_meeting_insight_status)
const introductionTemplateModal = ref<InstanceType<typeof IntroductionTemplateModal>>()

function templateSelection() {
  if (introductionTemplateModal.value && preMeetingInsightStatus.value == 'completed') {
    if (props.oneOnOneUser?.user_id == authStore().user_id) {
      introductionTemplateModal.value.show()
    }
  }
}


// functions
function startSession(redo = false) {
  const form = new Form({
    status: SessionStatus.InProgress
  })

  Swal.fire({
    text: 'Are you sure?',
    title: `${!redo ? 'Start' : 'Redo'} Session`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: `Yes, ${!redo ? 'Start' : 'Redo'} it!`,
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      sessionStore().patch(props.session.session_id, form, null, true)
      return Promise.all([createVideoRoom()])
    }
  }).then((result) => {
    if (result.isConfirmed) {
      router.push({
        name: 'one_on_one.main',
        params: { one_on_one_id: props.oneOnOneUser.one_on_one_id }
      })
    }
  })
}
function joinSession() {
  router.push({
    name: 'one_on_one.main',
    params: { one_on_one_id: props.oneOnOneUser.one_on_one_id }
  })
}
async function createVideoRoom() {
  // create video room
  var form = new Form({
    name: 'Video Room',
    video_roomable_id: props.session.sessionable_id,
    video_roomable_type: props.session.sessionable_type
  })

  await videoRoomStore().post(form)
}
function hidePopover() {
  isVisible.value = false;
};

</script>

<style lang="scss" scoped>
@keyframes appear {
  0% {
    opacity: 0;
    transform: scale(0);
  }

  50% {
    opacity: 0.5;
    transform: scale(1.2);
  }

  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-appear {
  animation: appear 3s ease-in-out infinite;
}

.animation-delay-600 {
  animation-delay: 0.6s;
}

.animation-delay-1200 {
  animation-delay: 1.2s;
}
</style>