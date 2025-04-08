<template>
  <div>
    <!-- @vue-ignore -->
    <WidgetContainer @close="noteStore().isKeepNoteWidgetExpanded = false" ref="widgetContainer"
      :winWinReport="winWinReport" />
    <PerfectScrollbar class="!absolute w-full h-full p-2">
      <button v-tippy="{ content: 'Keep Notes Widget', placement: 'left' }"
        :class="[{ 'text-primary': isKeepNoteWidgetExpanded }]" @click="expandNoteWidget()"
        class="block relative w-full h-[40px] rounded mb-2 text-lg"
        v-if="hasPermission(authStore().user?.user_id, winWinReport)">
        <Fa :icon="['fas', 'notes']" class="absolute-center" />
      </button>
      <router-link :to="{ name: 'win_win_report.huddle_statistics' }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Huddle Statistics', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
        navigate(evt)
        macroControl.updateCurrentPage(route.name)
      }
        " :class="macroControl.getClass(route.name)">
          <Fa :class="isActive ? 'text-primary' : 'text-gray-600'"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :icon="['fas', 'chart-user']" />
        </a>
      </router-link>
      <router-link :to="{ name: 'win_win_report.okrx' }" custom v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'OKRX and Scoreboards', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2 text-lg" :href="href" @click="(evt) => {
        navigate(evt)
        macroControl.updateCurrentPage(route.name)
      }
        " :class="macroControl.getClass(route.name)">
          <OKRx :is-active="isActive" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
            width="20" />
        </a>
      </router-link>
      <router-link :to="{ name: 'win_win_report.tsd_feedback' }" custom v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: '360 Degree Feedback', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2 text-lg" :href="href" @click="(evt) => {
        navigate(evt)
        macroControl.updateCurrentPage(route.name)
      }
        " :class="macroControl.getClass(route.name)">
          <TsdFeedback :is-active="isActive"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark" width="20" />
        </a>
      </router-link>

      <router-link :to="{ name: 'win_win_report.action_items' }" custom v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Call to Action', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
        navigate(evt)
        macroControl.updateCurrentPage(route.name)
      }
        " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <CallToActionIcon class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25"
            :isActive="isActive" />
        </a>
      </router-link>
      <router-link :to="{ name: 'win_win_report.designed_future' }" custom v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'Designed Future', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
        navigate(evt)
        macroControl.updateCurrentPage(route.name)
      }
        " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <DesignFutureIcon class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25"
            :isActive="isActive" />
        </a>
      </router-link>

      <router-link :to="{ name: 'win_win_report.retrospective_stats' }" custom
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
      <router-link :to="{ name: 'win_win_report.one_on_one_stats' }" custom
        v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: '1:1 Statistics', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
        navigate(evt)
        macroControl.updateCurrentPage(route.name)
      }
        " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <OneOnOneStatisticActive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            :width="25" v-if="macroControl.getClass(route.name)" />
          <OneOnOneStatisticInActive class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            :width="25" v-else />
        </a>
      </router-link>
      <router-link :to="{ name: 'win_win_report.history' }" custom v-slot="{ route, isActive, href, navigate }">
        <a v-tippy="{ content: 'WIN:WIN Agreements History', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
        navigate(evt)
        macroControl.updateCurrentPage(route.name)
      }
        " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <WinWinAgreementIcon :is-active="macroControl.getClass(route.name) != null" :is-dark="isDark"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :width="25" />
        </a>
      </router-link>


      <router-link :to="{ name: 'win_win_report.teramind' }" custom v-slot="{ route, isActive, href, navigate }">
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

      <div class="border-t dark:border-t-gray-600" v-if="winWinReport.status === 'completed'"></div>

      <router-link :to="{ name: 'win_win_report.export_preview' }" custom v-slot="{ href, navigate }"
        v-if="winWinReport.status === 'completed'">
        <a v-tippy="{ content: 'Export WIN:WIN Session', placement: 'left' }" target="_blank"
          class="block relative w-full h-[40px] rounded mt-2" :href="href" @click="(evt) => {
        navigate(evt)
      }
        ">
          <Fa :icon="['fal', 'download']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>

    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, onBeforeMount, type PropType } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// stores
import { noteStore } from '@/stores/note/note'
import { authStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme/theme'

// composables
import useMacroControl from '@/composables/utils/Session/useMacroControl'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// common components
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import TsdFeedback from '@/components/atomic-design/atoms/icons/macro/TsdFeedback.vue'
import OneOnOneStatisticActive from '@/components/atomic-design/atoms/icons/oneOnOne/statistic-active.vue'
import OneOnOneStatisticInActive from '@/components/atomic-design/atoms/icons/oneOnOne/statistic-inactive.vue'
import RetroStatisticActive from '@/components/atomic-design/atoms/icons/retrospective/statistic-active.vue'
import RetroStatisticInActive from '@/components/atomic-design/atoms/icons/retrospective/statistic-inactive.vue'
import WinWinAgreementIcon from '@/components/atomic-design/atoms/icons/winWinReport/WinWinAgreementIcon.vue'
import CallToActionIcon from '@/components/atomic-design/atoms/icons/macro/CallToAction.vue'
import DesignFutureIcon from '@/components/atomic-design/atoms/icons/macro/DesignFuture.vue'
import Teramind from '@/components/atomic-design/atoms/icons/oneOnOne/teramind.vue'

// relative components
import WidgetContainer from './components/WidgetContainer/index.vue'

defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})

// state
const macroControl = useMacroControl()
const widgetContainer = ref<InstanceType<typeof WidgetContainer>>()
const isDark = computed(() => useThemeStore().theme === "dark")
  
// computed
const isKeepNoteWidgetExpanded = computed(() => noteStore().isKeepNoteWidgetExpanded)

function expandNoteWidget() {
  // @ts-ignore
  noteStore().toggleKeepNoteWidget()
}

function hasPermission(userId: any, winWinReport: WinWinReport) {
  const { facilitator_id, user_id } = winWinReport;
  return userId === facilitator_id || userId === user_id;
}

watch(() => isKeepNoteWidgetExpanded.value, (isKeepNoteWidgetExpanded) => {
  widgetContainer.value?.expand(isKeepNoteWidgetExpanded)
  widgetContainer.value?.widgetSelection('note')
})

onBeforeMount(() => {

  // making sure that states reset to false if opened in other huddle
  // @ts-ignore
  noteStore().isKeepNoteWidgetExpanded = false
  // @ts-ignore
  noteStore().isKeepNoteArchiveExpanded = false
})
</script>
