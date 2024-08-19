<template>
  <div class="absolute h-full w-full flex flex-col">
    <div class="border-b bg-white px-3 py-2 flex items-center">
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
        <button @click="handleViewRecording" v-if="session?.status == 'completed'"
          v-tippy="isSessionComplete ? 'View Session Recording' : 'Playback Unavailable'"
          class="mr-2 flex space-x-2 items-center px-2 py-1 font-semibold focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white"
          :class="statusClass">
          <Fa :icon="['fal', 'video']" />
          <div>Playback</div>
        </button>
      </div>

      <div>
        <SessionControls v-if="authHuddleUser" :role="authHuddleUser?.role" :sessionableId="huddle.huddle_id"
          isFloatingVideoFeedMinimizedIfNoVideo sessionableType="huddle" session-name="Huddle" />
      </div>
    </div>
    <div class="grow relative" :class="displayClass + (isInWeeklyPlanner ? ' is-in-weekly-planner' : '')">
      <PerfectScrollbar v-if="isShowingHuddleUsers" class="!absolute member-list bg-slate-50 border-r"
        :class="isInWeeklyPlanner ? 'p-2' : 'p-4'">
        <HuddleUsers :isMinimized="isInWeeklyPlanner" :huddle="huddle" />
      </PerfectScrollbar>
      <PerfectScrollbar v-if="sessionStore().meta?.current_user_id && isShowingOkrxDisplay"
        class="!absolute okrx-display border-r">
        <OkrxDisplay class="mt-3" :huddle="huddle" />
      </PerfectScrollbar>
      <div class="absolute main-content bg-gray-200">
        <PerfectScrollbar class="!absolute w-full h-full">
          <RouterView :huddle="huddle" :userId="sessionStore().meta?.current_user_id" />
        </PerfectScrollbar>
      </div>
      <Macros :macroableId="huddle.huddle_id" macroableType="huddle" class="absolute macros border-l" />
    </div>
  </div>

  <!-- session recorder modal -->
  <!-- @vue-ignore -->
  <SessionRecorderModal ref="sessionRecorderModal" :actionableData="huddle" :actionableType="Model.Huddle"
    :actionable-id="huddle?.huddle_id" :session="session" isModal />

</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { ref, computed, type PropType } from 'vue'
import { useRoute } from 'vue-router'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { authStore } from '@/stores/auth'
import { sessionStore } from '@/stores/session/session'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

// enums
import Model from '@/enum/modules/Model'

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


//session recorder
const isSessionComplete = computed(() =>
  session.value?.status === 'completed' &&
  session.value?.transcription_status === 'completed' &&
  session.value?.recording_status === 'completed'
);

const statusClass = computed(() =>
  isSessionComplete.value ? 'bg-primary' : 'bg-gray-300'
);

const handleViewRecording = () => {
  if (isSessionComplete.value) {
    sessionRecorderModal.value?.show();
  }
};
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
