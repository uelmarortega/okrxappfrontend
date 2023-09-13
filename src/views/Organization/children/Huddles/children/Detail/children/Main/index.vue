<template>
  <div class="absolute h-full w-full flex flex-col">
    <div class="border-b bg-white p-3">
      <span class="inline-block relative font-semibold">
        {{ huddle.name }}
      </span>
    </div>
    <div class="grow relative">
      <PerfectScrollbar class="!absolute member-list bg-slate-50 border-r p-4">
        <HuddleUsers :huddle="huddle" />
      </PerfectScrollbar>
      <PerfectScrollbar v-if="huddleUserStore().current_user_id" class="!absolute okrx-display border-r p-4">
        OKRx Scoreboards
        <OkrxBrainstorm class="mt-3" :okrxable-id="huddle.huddle_id" okrxable-type="huddle" />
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

// common components
import OkrxBrainstorm from "@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue";

// relative components
import HuddleUsers from './components/HuddleUsers/index.vue';

defineProps({
  huddle: {
    type: Object,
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