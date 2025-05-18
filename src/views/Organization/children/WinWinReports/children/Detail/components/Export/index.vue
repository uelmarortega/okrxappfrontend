<template>
  <div class="exportMacro w-[250px] ml-auto p-4 bg-white dark:bg-black-700">
    <div class="flex mb-2">
      <button @click="close" class="ml-auto" v-tippy="'Close export'"
        v-if="route.name != 'win_win_report.export_preview'">
        <Fa :icon="['fal', 'close']" class="text-[10px]" />
      </button>
    </div>
    <div class="text-base border rounded border-gray-500 p-2 mb-4 dark:border-gray-600 dark:text-black-400">
      <Fa :icon="['fal', 'info-circle']" class="text-primary dark:text-white" /> <span>The PDF export captures only the content
        currently displayed on your screen.</span>
    </div>
    <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap dark:text-black-400">
      Select Macros to export:
    </h6>
    <div class="mt-3">
      <Switch v-model="filterExport.note" class="my-1" v-if="hasPermission(authStore().user?.user_id, winWinReport)">
        <Fa :icon="['fad', 'notes']" class="mr-2 dark:text-black-400" />
        Keep Notes
      </Switch>
      <Switch v-model="filterExport.huddleStat" class="my-1">
        <Fa :icon="['fas', 'chart-user']" class="mr-2 text-gray-600 dark:text-black-400" />
        Huddle Statistics
      </Switch>
      <Switch v-model="filterExport.scoreboard" class="my-1">
        <OKRx class="absolute top-[50%] translate-y-[-50%] dark" width="15" />
        <span class="ml-[24px]">OKRX and Scoreboards</span>
      </Switch>
      <Switch v-model="filterExport.feedback" class="my-1">
        <TsdFeedback class="absolute top-[50%] translate-y-[-50%] gray" :width="15" />
        <span class="ml-[24px]"> 360 Degree Feedback</span>
      </Switch>
      <!-- @vue-ignore -->
      <Switch v-if="isDesignedFutureEnabled" v-model="filterExport.designedFuture" class="my-1">
        <Fa :icon="['fal', 'hand-point-up']" class="mr-2" />
        Designed Future
      </Switch>
      <!-- @vue-ignore -->
      <Switch v-model="filterExport.callToAction" class="my-1" v-else>
        <Fa :icon="['fal', 'hand-point-up']" class="mr-2" />
        Call to Action
      </Switch>
      <Switch v-model="filterExport.retroStat" class="my-1"
        v-tippy="{ content: `${filterExport.retroStat ? '' : 'Retro stats disabled by default due to pagination'}`, placement: 'left' }">
        <RetrospectiveStatistic :width="15" class="absolute top-[50%] translate-y-[-50%]" :class="{'gray' : isDark}"/>  
        <span class="ml-[24px]">Retro Stats</span>
      </Switch>
      <Switch v-model="filterExport.oneOnOneStat" class="my-1"
        v-tippy="{ content: `${filterExport.oneOnOneStat ? '' : '1:1 stats disabled by default due to pagination'}`, placement: 'left' }">
        <OneOnOneStatistic :width="15" class="absolute top-[50%] translate-y-[-50%]" :class="{'gray' : isDark}"/>  
        <span class="ml-[24px]">1:1 Statistics</span>
      </Switch>
      <Switch v-model="filterExport.winWin" class="my-1">
        <WinWinAgreementIcon class="absolute top-[50%] translate-y-[-50%]" :width="15" :is-dark="isDark" />
        <span class="ml-[24px]">WIN:WIN History</span>
      </Switch>
      <Switch v-if="tsdFeedbackForm" v-model="filterExport.clientReport" class="my-1">
        <WinWinReportIcon class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">Client Evaluation</span>
      </Switch>
    </div>
    <div class="border-t mt-3 dark:border-t-gray-600"></div>
    <div class="mt-3">
      <button v-if="route.name === 'win_win_report.export_preview'"
        class="w-full py-1 px-2  focus:outline-none focus:ring-2 rounded text-center text-white"
        :class="!canExport ? 'border-gray-300 bg-gray-300' : 'focus:ring-blue-300 border border-blue-500 bg-primary'"
        v-tippy="{ placement: 'bottom', content: 'Export and download' }" :disabled="!canExport" @click="download">
        <Fa class="mr-2" :icon="['fal', 'download']" />
        Export to PDF
      </button>
    </div>

    <div class="text-base border rounded border-gray-500 p-2 mt-3" v-if="winWinReport.status != 'completed'">
      <Fa :icon="['fal', 'close']" class="text-danger" /> <span>Export disabled, the WIN:WIN
        is not yet completed.</span>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, watch, computed, type PropType, toRef } from 'vue'
import { useRoute } from 'vue-router'
import { parseISO } from 'date-fns'

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { authStore } from '@/stores/auth'
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form';
import { useThemeStore } from '@/stores/theme/theme'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// common components
import Switch from '@/components/atomic-design/atoms/Switch.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import TsdFeedback from '@/components/atomic-design/atoms/icons/macro/TsdFeedback.vue'
import RetrospectiveStatistic from '@/components/atomic-design/atoms/icons/retrospective/RetrospectiveStatistic.vue'
import OneOnOneStatistic from '@/components/atomic-design/atoms/icons/oneOnOne/OneOnOneStatistic.vue'
import WinWinAgreementIcon from '@/components/atomic-design/atoms/icons/winWinReport/WinWinAgreementIcon.vue'
import WinWinReportIcon from '@/components/atomic-design/atoms/icons/winWinReport/WinWinReportIcon.vue';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})

const route = useRoute()
const emits = defineEmits(['filterFormExport'])
const isDesignedFutureEnabled = computed(() => props.winWinReport.schedule ? parseISO(props.winWinReport.schedule.start_date).getTime() > parseISO('2024-04-25').getTime() : false)
const tsdFeedbackForm = computed(() => tsdFeedbackFormStore().entries.find(i => i.tsd_feedback_id === props.winWinReport.tsd_feedback_id && i.is_auto_assign_client))

interface FilterExport {
  note: boolean;
  huddleStat: boolean;
  scoreboard: boolean;
  feedback: boolean;
  designedFuture?: boolean;
  callToAction?: boolean;
  retroStat: boolean;
  oneOnOneStat: boolean;
  winWin: boolean;
  clientReport: boolean;
}

const filterExport = ref<FilterExport>({
  note: hasPermission(authStore().user?.user_id, toRef(props, 'winWinReport').value),
  huddleStat: true,
  scoreboard: true,
  feedback: true,
  ...(isDesignedFutureEnabled.value ? { designedFuture: true } : { callToAction: true }),
  retroStat: false,
  oneOnOneStat: false,
  winWin: true,
  clientReport: false,
});

// const anyFilterTrue = computed(() => {
//   for (const key in filterExport.value) {
//     // @ts-ignore
//     if (filterExport.value[key]) {
//       return true;
//     }
//   }
//   return false;
// });

const canExport = computed(() => {
  const anyFilterTrue = Object.values(filterExport.value).some(Boolean);
  return anyFilterTrue && props.winWinReport.status === 'completed';
});
const isDark = computed(() => useThemeStore().theme === "dark")

function close() {
  // @ts-ignore
  winWinReportStore().toggleExport()
}
function download() {
  // @ts-ignore
  winWinReportStore().isExportPdfDownloaded = true
}
function hasPermission(userId: any, winWinReport: WinWinReport) {
  const { facilitator_id, user_id } = winWinReport;
  return userId === facilitator_id || userId === user_id;
}

watch(() => filterExport.value, () => {
  emits('filterFormExport', filterExport.value)
}, { immediate: true })
</script>