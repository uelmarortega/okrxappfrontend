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
    <div class="grow relative">
      <PerfectScrollbar class="!absolute member-list bg-slate-50 border-r p-4">
        <HuddleUsers :huddle="huddle" />
      </PerfectScrollbar>
      <PerfectScrollbar v-if="huddleUserStore().current_user_id" class="!absolute okrx-display border-r">
        <OkrxDisplay class="mt-3" :huddle="huddle"/>
      </PerfectScrollbar>
      <div class="absolute main-content bg-gray-200">
        <PerfectScrollbar class="!absolute w-full h-full pb-[500px]">
          <RouterView :huddle="huddle" />
        </PerfectScrollbar>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from "vue3-perfect-scrollbar";

// store
import { huddleUserStore } from "@/stores/huddle/huddle_user";

// relative components
import HuddleUsers from './components/HuddleUsers/index.vue';
import OkrxDisplay from './components/OkrxDisplay/index.vue';
import SessionButton from './components/SessionButton/index.vue'
import type { PropType } from "vue";
import type { Huddle } from "@/types/Huddle/Huddle";

defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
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
  right: 0px;
}
</style>