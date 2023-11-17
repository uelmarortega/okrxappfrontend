<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full p-2 text-lg">
      <router-link :to="{ name: 'one_on_one.main' }" custom v-slot="{ route, href, navigate }">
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
          <Fa class="absolute-center" :icon="['fal', 'video']" />
        </a>
      </router-link>
      <router-link :to="{ name: 'one_on_one.check_in' }" custom v-slot="{ route, href, navigate }">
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
          <Fa
            :icon="['fal', 'user-check']"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          />
        </a>
      </router-link>
      <router-link
        :to="{ name: 'one_on_one.agendas' }"
        custom
        v-slot="{ route, isActive, href, navigate }"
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
          :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')"
        >
          <Fa
            :icon="['fal', 'circle-o']"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          />
        </a>
      </router-link>
      <router-link
        :to="{ name: 'one_on_one.okrxs' }"
        custom
        v-slot="{ route, isActive, href, navigate }"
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
      <router-link
        :to="{ name: 'one_on_one.task_priorities' }"
        custom
        v-slot="{ route, isActive, href, navigate }"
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
        :to="{ name: 'one_on_one.action_items' }"
        custom
        v-slot="{ route, isActive, href, navigate }"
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
          :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')"
        >
          <Fa
            :icon="['fal', 'hand-point-up']"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          />
        </a>
      </router-link>
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// composables
import useMacroControl from '@/composables/utils/Session/useMacroControl'

// common components
import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'

// state
const macroControl = useMacroControl()
</script>
