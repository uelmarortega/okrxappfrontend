<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full p-2 text-lg">
      <router-link :to="{ name: 'one_on_one.main', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: '1on1 Room', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2 dark:text-black-400"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')">
          <Fa :icon="['fal', 'video']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>
      <router-link :to="{ name: 'one_on_one.check_in', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Check-in', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2 dark:text-black-400"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')">
          <Fa :icon="['fal', 'user-check']"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>
      <router-link :to="{ name: 'one_on_one.agendas', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Agenda', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2 dark:text-black-400"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')">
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
          <OKRx :is-active="isActive" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            width="20" />
        </a>
      </router-link>
      <router-link v-if="isMacroEnabled(MacroName.top_priorities)" :to="{ name: 'one_on_one.task_priorities', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Task Priorities', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')">
          <TaskPriority class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :class="isActive ? 'primary white' : 'gray'" width="50" />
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

      <router-link v-if="isMacroEnabled(MacroName.retro_stats)" :to="{ name: 'one_on_one.retrospective_stats', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Retrospective Statistics', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')">
          <RetrospectiveStatistic :width="20" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :class="isActive ? 'primary white' : 'gray'"/>  
        </a>
      </router-link>

      <router-link v-if="isMacroEnabled(MacroName.coaching_log)" :to="{ name: 'one_on_one.coaching', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Coaching Log', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')">
          <Coaching :width="20" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :class="isActive ? 'primary white' : 'gray'"/>  
        </a>
      </router-link>
      <router-link v-if="isMacroEnabled(MacroName.frameworks)" :to="{ name: 'one_on_one.frameworks', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Frameworks', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')">
          <Framework :width="18" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :class="isActive ? 'primary white' : 'gray'"/>  
        </a>
      </router-link>

      <!-- specifically for goteam instance only for now -->
      <router-link :to="{ name: 'one_on_one.powerhour' }" custom v-slot="{ route, isActive, href, navigate }"
        v-if="authStore().currentOrganization?.organization_id === 1 && isMacroEnabled(MacroName.power_hour)">
        <a v-tippy="{ content: 'Power Hour', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name)">
          <!-- different case of icon due to multiple preset color -->
          <Powerhour :is-active="isActive" :is-dark="isDark"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>

      <router-link :to="{ name: 'one_on_one.linkedin_learning' }" custom v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'LinkedIn Learning', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name)">
          <!-- different case of icon due to multiple preset color -->
          <LinkedInLearning :is-active="isActive" :is-dark="isDark"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>

      <router-link :to="{ name: 'one_on_one.histories', query: routeRedirection.query }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: '1on1 History', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name)">
          <!-- different case of icon due to multiple preset color -->
          <History :width="24" :is-active="isActive" :is-dark="isDark"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" /> 
        </a>
      </router-link>

      <router-link v-if="isMacroEnabled(MacroName.teramind)" :to="{ name: 'one_on_one.teramind' }" custom v-slot="{ route, isActive, href, navigate }">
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

      <div class="border-t dark:border-t-gray-600" v-if="session"></div>

      <button v-if="session" v-tippy="{ content: 'Copilot', placement: 'left' }"
        :class="copilotSessionStore().isWidgetExpanded ? 'text-primary dark:text-white' : 'text-gray-700 dark:text-black-400'"
        @click="copilotSessionStore().toggleCopilotWidget" class="block relative w-full h-[40px] rounded mt-2 text-lg">

        <Fa :icon="['fas', 'sparkles']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
      </button>

      <router-link :to="{ name: 'one_on_one.export_preview', query: routeRedirection.query }" custom
        v-slot="{ href, navigate }">
        <a v-tippy="{ content: 'Export 1on1 Session', placement: 'left' }" target="_blank"
          class="block relative w-full h-[40px] rounded dark:text-black-400" :href="href" @click="(evt) => {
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
import { useThemeStore } from '@/stores/theme/theme'
import MacroName from '@/enum/modules/macro/MacroName'

// composables
import useMacroControl from '@/composables/utils/Session/useMacroControl'

// common components
import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import History from '@/components/atomic-design/atoms/icons/oneOnOne/History.vue'
import Framework from '@/components/atomic-design/atoms/icons/oneOnOne/Framework.vue'
import Coaching from '@/components/atomic-design/atoms/icons/oneOnOne/Coaching.vue'
import RetrospectiveStatistic from '@/components/atomic-design/atoms/icons/retrospective/RetrospectiveStatistic.vue'
import Teramind from '@/components/atomic-design/atoms/icons/oneOnOne/teramind.vue'
import Powerhour from '@/components/atomic-design/atoms/icons/oneOnOne/PowerHour.vue'
import LinkedInLearning from '@/components/atomic-design/atoms/icons/oneOnOne/LinkedInLearning.vue'
// state
const macroControl = useMacroControl()
const routeRedirection = useRoute()
const route = useRoute()
const isDark = computed(() => useThemeStore().theme === "dark")

defineProps({
  session: {
    type: Object as PropType<Session>,
  },
})

const macros = computed(() => macrosStore().entries.filter((i) => i.macroable_type === Model.OneOnOne && i.macroable_id === parseInt(route.params.one_on_one_id as string)))

function isMacroEnabled(name: string) {
  if (!macros.value) return true

  const macro = macros.value.find((i) => i.name === name)

  if (!macro) {
    return false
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
