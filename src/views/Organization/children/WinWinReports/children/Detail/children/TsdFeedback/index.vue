<template>
  <div class="absolute w-full h-full bg-white rounded border flex flex-col dark:bg-black-700 dark:border-gray-600">
    <div class="border-b p-3 flex dark:border-b-gray-600">
      <div class="font-semibold text-lg dark:text-white">360 Degree Feedback</div>
      <AISummaryBtn v-if="currentSession" class="ml-auto" :winWinReport="winWinReport" :session="currentSession" />
    </div>
    <div class="relative grow flex">
      <div class="border-r w-[300px] p-4 dark:border-r-gray-600">
        <router-link
          v-if="sessionMeta?.tsd_feedback_ai_summary_status == 'completed'"
          :to="{ name: 'win_win_report.tsd_feedback.ai_summary' }"
          custom
          v-slot="{ isActive, href, navigate }"
        >
          <a
            :class="{ 'bg-gray-100 text-primary dark:bg-black-800 dark:text-white': isActive }"
            class="block relative p-3 rounded mb-2 dark:text-black-400 dark:hover:text-white"
            :href="href"
            @click="navigate"
          >
            <Fa :icon="['fas', 'sparkles']" class="mr-3" />
            AI Summary
          </a>
        </router-link>
        <router-link
          :to="{ name: 'win_win_report.tsd_feedback.forms' }"
          custom
          v-slot="{ isActive, href, navigate }"
        >
          <a
            :class="{ 'bg-gray-100 text-primary dark:bg-black-800 dark:text-white': isActive }"
            class="block relative p-3 rounded mb-2 dark:text-black-400 dark:hover:text-white"
            :href="href"
            @click="navigate"
          >
            <Fa :icon="['fal', 'comment']" class="mr-3" />
            Feedback Form
          </a>
        </router-link>
        <router-link
          v-if="isAuthCanViewClientFeedback"
          :to="{ name: 'win_win_report.tsd_feedback.client_feedback' }"
          custom
          v-slot="{ isActive, href, navigate }"
        >
          <a
            :class="{ 'bg-gray-100 text-primary dark:bg-black-800 dark:text-white': isActive }"
            class="block relative p-3 rounded mb-2 dark:text-black-400 dark:hover:text-white"
            :href="href"
            @click="navigate"
          >
            <Fa :icon="['fal', 'thumbs-up']" class="mr-3" />
            Client Feedback
          </a>
        </router-link>
        <router-link
          :to="{ name: 'win_win_report.tsd_feedback.core_value_ratings' }"
          custom
          v-slot="{ isActive, href, navigate }"
        >
          <a
            :class="{ 'bg-gray-100 text-primary dark:bg-black-800 dark:text-white': isActive }"
            class="block relative p-3 rounded mb-2 dark:text-black-400 dark:hover:text-white"
            :href="href"
            @click="navigate"
          >
            <Fa :icon="['fal', 'star']" class="mr-3" />
            Organization Values Rating
          </a>
        </router-link>
      </div>
      <div class="grow relative">
        <PerfectScrollbar class="!absolute w-full h-full p-3">
          <router-view :winWinReport="winWinReport" :session="currentSession" />
        </PerfectScrollbar>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// stores
import { winWinClientPocStore } from '@/stores/win_win/win_win_client_poc';
import { authStore } from '@/stores/auth';
import { sessionStore } from '@/stores/session/session';

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// enums
import Model from '@/enum/modules/Model';
import SessionStatus from '@/enum/modules/session/SessionStatus';

// composables
import usePermission from '@/composables/usePermission';

// relative components
import AISummaryBtn from './components/AISummaryBtn.vue';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

// computed
const winWinClientPoc = computed(() => winWinClientPocStore().entries.find(i => i.win_win_report_id === props.winWinReport.win_win_report_id))
const isAuthFacilitator = computed(() => {
  return props.winWinReport.facilitator_id == authStore().user_id || (authStore().user_id === props.winWinReport.facilitator_id && usePermission().isAdmin())
})
const currentSession = computed(() => sessionStore().entries.find(i => i.sessionable_id == props.winWinReport.win_win_report_id && i.sessionable_type == Model.WinWinReport))
const sessionMeta = computed(() => currentSession.value?.meta)
const isAuthCanViewClientFeedback = computed(() => {
  if (!winWinClientPoc.value) {
    return false
  }

  if (isAuthFacilitator.value) {
    return true
  }

  if (
    props.winWinReport.user_id == authStore().user_id && 
    (props.winWinReport.status === 'completed' || currentSession.value?.status === SessionStatus.InProgress || currentSession.value?.status === SessionStatus.Completed)
  ) {
    return true
  }

  return false
})
</script>
