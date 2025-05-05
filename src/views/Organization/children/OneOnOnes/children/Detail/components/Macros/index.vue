<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full p-2 text-lg">
      <router-link :to="{ name: 'one_on_one.main', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: '1on1 Room', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary bg-blue-200' : '')">
          <Fa :icon="['fal', 'video']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>
      <router-link :to="{ name: 'one_on_one.check_in', query: routeRedirection.query }" custom
        v-slot="{ route, href, navigate }">
        <a v-tippy="{ content: 'Check-in', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name)">
          <Fa :icon="['fal', 'user-check']"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>
      <router-link :to="{ name: 'one_on_one.agendas', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Agenda', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <Fa :icon="['fal', 'circle-o']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>
      <router-link :to="{ name: 'one_on_one.okrxs', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'OKRx Scoreboards', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2 text-lg" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name)">
          <OKRx :is-active="isActive" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
            width="20" />
        </a>
      </router-link>
      <router-link v-if="isMacroEnabled('Task Priority')" :to="{ name: 'one_on_one.task_priorities', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Task Priorities', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' primary' : '')">
          <TaskPriority class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark" width="50" />
        </a>
      </router-link>
      <!-- <router-link :to="{ name: 'one_on_one.action_items', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Action Items', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <Fa :icon="['fal', 'hand-point-up']"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link> -->

      <router-link v-if="isMacroEnabled('Retrospective Statistics')" :to="{ name: 'one_on_one.retrospective_stats', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Retrospective Statistics', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <RetroStatisticActive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25"
            v-if="macroControl.getClass(route.name)" />
          <RetroStatisticInActive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            :width="25" v-else />
        </a>
      </router-link>

      <router-link v-if="isMacroEnabled('Coaching Log')" :to="{ name: 'one_on_one.coaching', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Coaching Log', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <CoachingActive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25"
            v-if="macroControl.getClass(route.name)" />
          <CoachingInactive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25"
            v-else />
        </a>
      </router-link>
      <router-link v-if="isMacroEnabled('Frameworks')" :to="{ name: 'one_on_one.frameworks', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Frameworks', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <FrameworkActive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25"
            v-if="macroControl.getClass(route.name)" />
          <FrameworkInActive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25"
            v-else />
        </a>
      </router-link>

      <!-- specifically for goteam instance only for now -->
      <router-link :to="{ name: 'one_on_one.powerhour' }" custom v-slot="{ route, isActive, href, navigate }"
        v-if="authStore().currentOrganization?.organization_id === 1 && isMacroEnabled('Power Hour')">
        <a v-tippy="{ content: 'Power Hour', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name)">
          <Powerhour :is-active="isActive"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>

      <router-link v-if="isMacroEnabled('Room History')" :to="{ name: 'one_on_one.histories', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: '1on1 History', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <HistoryActive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25"
            v-if="macroControl.getClass(route.name)" />
          <HistoryInActive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25"
            v-else />
        </a>
      </router-link>

      <router-link v-if="isMacroEnabled('Teramind')" :to="{ name: 'one_on_one.teramind' }" custom v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Teramind', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name)">
          <Teramind :is-active="isActive" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            width="20" />
        </a>
      </router-link>

      <div class="border-t" v-if="session"></div>

      <button v-if="session" v-tippy="{ content: 'Copilot', placement: 'left' }"
        :class="copilotSessionStore().isWidgetExpanded ? 'text-primary' : 'text-gray-700'"
        @click="copilotSessionStore().toggleCopilotWidget" class="block relative w-full h-[40px] rounded mt-2 text-lg">

        <Fa :icon="['fas', 'sparkles']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
      </button>

      <router-link :to="{ name: 'one_on_one.export_preview', query: routeRedirection.query }" custom
        v-slot="{ href, navigate }">
        <a v-tippy="{ content: 'Export 1on1 Session', placement: 'left' }" target="_blank"
          class="block relative w-full h-[40px] rounded" :href="href" @click="(evt) => {
            navigate(evt)
          }
          " v-if="session && session?.status != 'missed'">
          <Fa :icon="['fal', 'download']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>
    </PerfectScrollbar>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { useRoute } from 'vue-router'

// types
import type { Session } from '@/types/Session/Session'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { copilotSessionStore } from '@/stores/ai/copilot_session'
import { authStore } from '@/stores/auth'
import { macrosStore } from '@/stores/macro/macros'

// enums
import Model from '@/enum/modules/Model'

// composables
import useMacroControl from '@/composables/utils/Session/useMacroControl'

// common components
import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import HistoryActive from '@/components/atomic-design/atoms/icons/oneOnOne/history-active.vue'
import HistoryInActive from '@/components/atomic-design/atoms/icons/oneOnOne/history-inactive.vue'
import CoachingActive from '@/components/atomic-design/atoms/icons/oneOnOne/coaching-active.vue'
import FrameworkActive from '@/components/atomic-design/atoms/icons/oneOnOne/framework-active.vue'
import FrameworkInActive from '@/components/atomic-design/atoms/icons/oneOnOne/framework-inactive.vue'
import CoachingInactive from '@/components/atomic-design/atoms/icons/oneOnOne/coaching-inactive.vue'
import RetroStatisticActive from '@/components/atomic-design/atoms/icons/retrospective/statistic-active.vue'
import RetroStatisticInActive from '@/components/atomic-design/atoms/icons/retrospective/statistic-inactive.vue'
import Teramind from '@/components/atomic-design/atoms/icons/oneOnOne/teramind.vue'
import Powerhour from '@/components/atomic-design/atoms/icons/oneOnOne/PowerHour.vue'

// state
const macroControl = useMacroControl()
const routeRedirection = useRoute()
const route = useRoute()

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
  },
})

const macros = computed(() => macrosStore().entries.filter((i) => i.macroable_type === Model.OneOnOne && i.macroable_id === props.session?.sessionable_id))

function isMacroEnabled(name: string) {
  if (!macros.value) return true

  const macro = macros.value.find((i) => i.name === name)

  if (!macro) {
    return true
  }

  return macro.is_enabled
}

watch(
  () => route.params.one_on_one_id,
  () => {
    // @ts-ignore
    oneOnOneStore().isExportPdfExpanded = false
  }
)
</script>
