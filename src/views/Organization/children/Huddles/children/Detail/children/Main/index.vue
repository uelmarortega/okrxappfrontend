<template>
  <div class="absolute h-full w-full flex flex-col">
    <div class="border-b bg-white p-3 flex items-center">
      <div class="w-[350px] truncate">
          {{ huddle.name }}
      </div>
      <div class="ml-auto">
        <SessionButton :sessionable-id="huddle.huddle_id" sessionable-type="huddle"/>
      </div>
    </div>
    <div class="grow relative" :class="displayClass">
      <PerfectScrollbar v-if="isShowingHuddleUsers" class="!absolute member-list bg-slate-50 border-r p-4">
        <HuddleUsers :huddle="huddle" />
      </PerfectScrollbar>
      <PerfectScrollbar v-if="huddleUserStore().current_user_id && isShowingOkrxDisplay" class="!absolute okrx-display border-r">
        <OkrxDisplay class="mt-3" :huddle="huddle"/>
      </PerfectScrollbar>
      <div class="absolute main-content bg-gray-200">
        <PerfectScrollbar class="!absolute w-full h-full">
          <RouterView :huddle="huddle" />
        </PerfectScrollbar>
      </div>
      <Macros class="absolute macros border-l" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from "vue3-perfect-scrollbar";
import { computed, type PropType } from "vue";
import { useRoute } from "vue-router";

// store
import { huddleUserStore } from "@/stores/huddle/huddle_user";

// types
import type { Huddle } from "@/types/Huddle/Huddle";

// relative components
import HuddleUsers from './components/HuddleUsers/index.vue';
import OkrxDisplay from './components/OkrxDisplay/index.vue';
import SessionButton from './components/SessionButton/index.vue'
import Macros from './components/Macros/index.vue'

defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

const route = useRoute()

// computed
const displayClass = computed(() => {
  if (!isShowingOkrxDisplay.value && !isShowingHuddleUsers.value) {
    return 'hidden-huddle-user-okrx-display'
  } else if (!isShowingOkrxDisplay.value) {
    return 'hidden-okrx-display'
  }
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
</style>