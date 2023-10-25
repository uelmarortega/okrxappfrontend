<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full p-2">
      <router-link :to="{ name: 'huddle.main.task_priorities' }" custom v-slot="{ isActive, href, navigate }">
        <a class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="navigate"
          :class="isActive ? 'bg-slate-200 primary' : ''">
          <TaskPriority class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark" width="50" />
        </a>
      </router-link>
      <router-link :to="{ name: 'huddle.main.power_moves' }" custom v-slot="{ isActive, href, navigate }">
        <a class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="navigate"
          :class="isActive ? 'bg-slate-200 warning' : ''">
          <PowerMove class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark" width="50" />
        </a>
      </router-link>
      <router-link :to="{ name: 'huddle.main.kpis' }" custom v-slot="{ isActive, href, navigate }">
        <a class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="navigate"
          :class="isActive ? 'bg-slate-200 warning' : ''">
          <Kpi :is-active="isActive" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
            width="20" />
        </a>
      </router-link>
      <button class="block relative w-full h-[40px] rounded mb-2 text-lg"
        :class="false ? 'bg-slate-200 warning text-primary' : ''">
        <Fa :icon="['fas', 'message-lines']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
      </button>
      <router-link :to="{ name: 'huddle.main.history' }" custom v-slot="{ isActive, href, navigate }">
        <a class="block relative w-full h-[40px] rounded mb-2 text-lg" :href="href" @click="navigate"
          :class="isActive ? 'bg-slate-200 warning text-primary' : ''">
          <Fa :icon="['fal', 'clock']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>
      <div class="border-t"></div>
      <router-link :to="{ name: 'huddle.main.okrxs' }" custom v-slot="{ isActive, href, navigate }">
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

</script>