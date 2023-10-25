<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full p-2">
      <router-link :to="{ name: 'win_win_report.huddle_statistics' }" custom v-slot="{ isActive, href, navigate }">
        <a class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="navigate"
          :class="isActive ? 'bg-slate-200 warning' : ''">
          <Fa :class="isActive ? 'text-primary' : 'text-gray-600'" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :icon="['fas', 'chart-user']" />
        </a>
      </router-link>
      <router-link :to="{ name: 'win_win_report.okrx' }" custom v-slot="{ isActive, href, navigate }">
        <a class="block relative w-full h-[40px] rounded mb-2 text-lg" :href="href" @click="navigate"
          :class="isActive ? 'bg-slate-200 warning text-primary' : ''">
          <OKRx :is-active="isActive" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
            width="20" />
        </a>
      </router-link>
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from "vue3-perfect-scrollbar";

// common components
import TaskPriority from "@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue";
import PowerMove from "@/components/atomic-design/atoms/icons/huddle/PowerMove.vue";
import Kpi from "@/components/atomic-design/atoms/icons/huddle/Kpi.vue";
import OKRx from "@/components/atomic-design/atoms/icons/huddle/OKRx.vue";
import type { isActive } from "@tiptap/vue-3";

</script>