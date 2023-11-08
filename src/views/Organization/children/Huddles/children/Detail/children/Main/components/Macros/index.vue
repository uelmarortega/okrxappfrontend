<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full p-2">
      <router-link
        :to="{ name: 'huddle.main.task_priorities' }"
        custom
        v-slot="{ isActive, href, navigate, route }"
      >
        <a
          class="block relative w-full h-[40px] rounded mb-2"
          :href="href"
          @click="
            (evt) => {
              navigate(evt)
              macroControl.updateCurrentPage(route.name)
            }
          "
          :class="macroControl.getClass(route.name) + (isActive ? ' primary' : '')"
        >
          <TaskPriority
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
            width="50"
          />
        </a>
      </router-link>
      <router-link
        :to="{ name: 'huddle.main.power_moves' }"
        custom
        v-slot="{ isActive, href, navigate, route }"
      >
        <a
          class="block relative w-full h-[40px] rounded mb-2"
          :href="href"
          @click="
            (evt) => {
              navigate(evt)
              macroControl.updateCurrentPage(route.name)
            }
          "
          :class="macroControl.getClass(route.name) + (isActive ? ' warning' : '')"
        >
          <PowerMove
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
            width="50"
          />
        </a>
      </router-link>
      <router-link
        :to="{ name: 'huddle.main.kpis' }"
        custom
        v-slot="{ isActive, href, navigate, route }"
      >
        <a
          class="block relative w-full h-[40px] rounded mb-2"
          :href="href"
          @click="
            (evt) => {
              navigate(evt)
              macroControl.updateCurrentPage(route.name)
            }
          "
          :class="macroControl.getClass(route.name)"
        >
          <Kpi
            :is-active="isActive"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
            width="20"
          />
        </a>
      </router-link>
      <button class="block relative w-full h-[40px] rounded mb-2 text-lg">
        <Fa
          :icon="['fas', 'message-lines']"
          class="absolute-center"
        />
      </button>
      <router-link :to="{ name: 'huddle.main.history' }" custom v-slot="{ href, navigate, route }">
        <a
          class="block relative w-full h-[40px] rounded mb-2 text-lg"
          :href="href"
          @click="
            (evt) => {
              navigate(evt)
              macroControl.updateCurrentPage(route.name)
            }
          "
          :class="macroControl.getClass(route.name)"
        >
          <Fa
            :icon="['fal', 'clock']"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          />
        </a>
      </router-link>
      <div class="border-t"></div>
      <router-link
        :to="{ name: 'huddle.main.okrxs' }"
        custom
        v-slot="{ isActive, href, navigate, route }"
      >
        <a
          class="block relative w-full h-[40px] rounded mb-2 text-lg"
          :href="href"
          @click="
            (evt) => {
              navigate(evt)
              macroControl.updateCurrentPage(route.name)
            }
          "
          :class="macroControl.getClass(route.name)"
        >
          <OKRx
            :is-active="isActive"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
            width="20"
          />
        </a>
      </router-link>
    </PerfectScrollbar>
    <div class="expand-panel absolute h-full w-[400px] bg-white right-full border-l shadow-lg">
      <ChatWidget :chatableId="macroableId" :chatableType="macroableType" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// composables
import useMacroControl from '@/composables/utils/Session/useMacroControl'

// common components
import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import PowerMove from '@/components/atomic-design/atoms/icons/huddle/PowerMove.vue'
import Kpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'

// relative components
import ChatWidget from './components/ChatWidget/index.vue'

defineProps({
  macroableId: {
    type: Number,
    required: true
  },
  macroableType: {
    type: String,
    required: true
  },
})

// state
const macroControl = useMacroControl()
</script>
