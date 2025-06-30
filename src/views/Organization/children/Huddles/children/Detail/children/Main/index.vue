<template>
  <div class="absolute h-full w-full flex flex-col">
    <div class="border-b bg-white px-3 py-[0.4rem] flex items-center dark:border-b-gray-800 dark:bg-black-900 dark:text-white">
      <div class="w-[330px] flex items-center">
        <div class="grow truncate text-lg font-semibold">
          {{ huddle.name }}
        </div>
        <Options :huddle="huddle" />
      </div>
      <div class="mx-auto flex">
        <MemberTimer class="mr-3" />
        <SessionTimer />
      </div>
      <WeeklyPlannerBtn />
      <TeamPurpose class="mr-3" :huddle="huddle" />

      <!-- session recorder -->
      <div>
        <button @click="handleViewRecording" v-if="session?.recording_status == 'completed'"
          v-tippy="'View Session Recording'"
          class="mr-2 flex space-x-2 items-center px-2 py-1 font-semibold focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-primary">
          <Fa :icon="['fal', 'video']" />
          <div>Playback</div>
        </button>
      </div>

      <div>
        <SessionControls v-if="authHuddleUser" :role="authHuddleUser?.role" :sessionableId="huddle.huddle_id"
          isFloatingVideoFeedMinimizedIfNoVideo sessionableType="huddle" session-name="Huddle" @started="handleSessionStarted" />
      </div>
    </div>
    <div class="grow relative"
      :class="displayClass + (isInWeeklyPlannerAndOkrxDisplayNotExpandedComputed ? ' is-in-weekly-planner' : '')">
      <PerfectScrollbar v-if="isShowingHuddleUsers" class="!absolute member-list bg-slate-50 border-r dark:bg-black-700 dark:border-r-gray-600"
        :class="[isInWeeklyPlannerAndOkrxDisplayNotExpandedComputed ? 'p-2' : 'p-4', isOkrxDisplayExpanded ? 'z-10' : '']">

        <HuddleUsers :isMinimized="isInWeeklyPlannerAndOkrxDisplayNotExpandedComputed" :huddle="huddle" />
      </PerfectScrollbar>
      <PerfectScrollbar v-if="sessionStore().meta?.current_user_id && isShowingOkrxDisplay"
        class="!absolute okrx-display border-r dark:border-r-gray-600"
        :class="{ '!left-0 !w-full pl-[21.9rem] pr-[8rem]': isOkrxDisplayExpanded }">
        <OkrxDisplay class="mt-3" :huddle="huddle" :is-okrx-display-expand="isOkrxDisplayExpanded"
          @expand-okrx-display="expandOkrxDisplay" />
      </PerfectScrollbar>
      <div class="absolute main-content bg-gray-200 dark:bg-black-700" :class="{ 'hidden': isOkrxDisplayExpanded }">
        <PerfectScrollbar class="!absolute w-full h-full">
          <RouterView :huddle="huddle" :userId="sessionStore().meta?.current_user_id" />
        </PerfectScrollbar>
      </div>

      <!-- for orkx display expansion custom route labels -->
      <div class="flex flex-col !absolute collapsed-macro right-[50px] p-2"
        :class="{ 'hidden': !isOkrxDisplayExpanded }" @click="expandOkrxDisplay">
        <div
          class="relative text-gray-700 w-full h-full cursor-pointer bg-gray-200 rounded hover:bg-blue-200 hover:text-primary dark:bg-black-600 dark:text-black-400 dark:hover:bg-primary dark:hover:text-white">
          <span class="macro-item font-medium text-md">
            {{ routeLabel }}
          </span>
        </div>
      </div>

      <Macros :macroableId="huddle.huddle_id" macroableType="huddle" class="absolute macros border-l dark:border-l-gray-600" />
    </div>

    <!-- session recorder modal -->
    <!-- @vue-ignore -->
    <SessionRecorderModal ref="sessionRecorderModal" v-if="session" :session="session" isModal />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { ref, computed, type PropType, watch } from 'vue'
import { useRoute } from 'vue-router'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { authStore } from '@/stores/auth'
import { sessionStore } from '@/stores/session/session'
import { userStore } from '@/stores/user'
import { videoRoomStore } from '@/stores/video_room/video_room';
import { sessionRecorderStore } from '@/stores/session/session_recorder'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// common components
import SessionControls from '@/components/atomic-design/organisms/SessionControls/index.vue'
import SessionTimer from '@/components/atomic-design/organisms/Timer/SessionTimer/index.vue'
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue';

// relative components
import HuddleUsers from './components/HuddleUsers/index.vue'
import OkrxDisplay from './components/OkrxDisplay/index.vue'
import Macros from './components/Macros/index.vue'
import MemberTimer from './components/MemberTimer/index.vue'
import TeamPurpose from './components/TeamPurpose.vue'
import Options from './components/Options.vue'
import WeeklyPlannerBtn from './components/WeeklyPlannerBtn.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

const route = useRoute()
const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()
const isOkrxDisplayExpanded = ref(false)

// computed
const session = computed(() => sessionStore().currentSession)
const authHuddleUser = computed(() =>
  huddleUserStore().entries.find(
    (i: any) => i.huddle_id == props.huddle.huddle_id && i.user_id == authStore().user?.user_id
  )
)
const displayClass = computed(() => {
  if (!isShowingOkrxDisplay.value && !isShowingHuddleUsers.value) {
    return 'hidden-huddle-user-okrx-display'
  } else if (!isShowingOkrxDisplay.value) {
    return 'hidden-okrx-display'
  }
  return ''
})
const isShowingOkrxDisplay = computed(() => {
  /**
   * Check if the current page is okrx page
   */
  if (route.name === 'huddle.main.okrxs' || route.name === 'huddle.main.history') {
    return false
  }
  return true
})
const isShowingHuddleUsers = computed(() => {
  /**
   * Check if the current page is okrx page
   */
  if (route.name === 'huddle.main.history') {
    return false
  }
  return true
})
const isInWeeklyPlanner = computed(() => route.matched.some(
  ({ name }) => name == 'huddle.main.weekly_planner'
))

const isInWeeklyPlannerAndOkrxDisplayNotExpandedComputed = computed(() =>
  isInWeeklyPlanner.value && !isOkrxDisplayExpanded.value
);

const handleViewRecording = () => {
  sessionRecorderModal.value?.show();
};

const okrxDisplayExpander = computed(() => userStore().entries.find(i => i.user_id === sessionStore().meta?.okrx_display_expander_user_id))
const routeLabel = computed(() => {
  const matchedRecord = route.matched.find((record) => record.name === route.name)
  return matchedRecord?.meta?.label || 'No label found'
})


// function to expand okrx display in huddles
function expandOkrxDisplay() {
  if (session.value?.status === SessionStatus.InProgress) {
    if (okrxDisplayExpander.value) {
      sessionStore().setMeta({
        okrx_display_expander_user_id: null
      })
    } else {
      sessionStore().setMeta({
        okrx_display_expander_user_id: authStore().user_id
      })
    }
  } else {
    //allow expansion to work even if session is not in progress
    isOkrxDisplayExpanded.value = !isOkrxDisplayExpanded.value
  }
}

const handleSessionStarted = () => {
  if (props.huddle.is_recording_default_enabled) {
    sessionRecorderStore().startRecordingImmediately = true
  }
}

watch(() => okrxDisplayExpander.value, () => {
  if (okrxDisplayExpander.value && videoRoomStore().webrtc?.status === 'connected') {
    isOkrxDisplayExpanded.value = true
  } else {
    isOkrxDisplayExpanded.value = false
  }
})

watch(() => videoRoomStore().webrtc?.status, () => {
  if (videoRoomStore().webrtc?.status === 'connected' && okrxDisplayExpander.value) {
    isOkrxDisplayExpanded.value = true
  } else {
    isOkrxDisplayExpanded.value = false // always return to false if expander is set from empty session
  }
})

watch(() => route.name, () => {
  //expanded okrx display only available to other route except these two macros
  if (route.name == 'huddle.main.history' || route.name == 'huddle.main.okrxs') {
    isOkrxDisplayExpanded.value = false
  }
})


</script>
<style lang="scss" scoped>
.member-list {
  width: 350px;
  height: 100%;
  top: 0px;
}

.okrx-display {
  height: 100%;
  top: 0px;
  left: 350px;
  width: 450px;
}

.main-content {
  top: 0px;
  left: 800px;
  height: 100%;
  right: 60px;
}

.macros {
  right: 0px;
  height: 100%;
  width: 60px;
}

.hidden-huddle-user-okrx-display {
  .main-content {
    left: 0px;
  }
}

.hidden-okrx-display {
  .main-content {
    left: 350px;
  }
}

.is-in-weekly-planner {
  .member-list {
    width: 60px;
  }

  .okrx-display {
    left: 60px;
    width: 350px;
  }

  .main-content {
    left: 410px;
  }
}

.collapsed-macro {
  width: 60px;
  height: 100%;
  border-radius: 6px;
  margin: 0 10px;

  .macro-item {
    position: absolute;
    top: 10px;
    left: 33px;
    white-space: nowrap;
    transform-origin: 0 0;
    transform: rotate(90deg);
  }
}

@media (max-width: 1600px) {
  .member-list {
    width: 250px;
  }

  .okrx-display {
    left: 250px;
    width: 350px;
  }

  .main-content {
    left: 600px;
    right: 60px;
  }
}

@media (max-width: 1280px) {
  .member-list {
    width: 200px;
  }

  .okrx-display {
    left: 200px;
    width: 300px;
  }

  .main-content {
    left: 500px;
    right: 60px;
  }
}
</style>
