<template>
  <div v-if="isSelectedMacro" class="py-1">
    <div v-if="isSelf" class="flex items-start">
      <div class="flex items-center space-x-2">
        <div class="bg-blue-100 p-1 px-2 text-primary text-sm font-semibold rounded w-[150px]"
          v-tippy="`${modularizedMatchedMacroLabel}`">
          <div class="flex space-x-2 items-center justify-center">
            <template v-if="actionableType == Model.Huddle && modularizedMatchedMacroIcon">
              <TaskPriority class="primary" width="14" v-if="huddlePriority" />
              <OKRx isActive width="14" v-if="huddleOKRx" />
              <PowerMoveNormal class="primary" width="14" v-if="huddlePowerMoves" />
              <KpiNormal isActive width="14" v-if="huddleKPI" />
              <Fa :icon="['fas', 'clock']" class="text-base primary" v-if="huddleHistory" />
            </template>
            <template v-else-if="actionableType == Model.OneOnOne && modularizedMatchedMacroIcon">
              <Fa :icon="['fal', 'video']" class="text-base primary" v-if="oneOnOneMain" />
              <Fa :icon="['fal', 'user-check']" class="text-base primary" v-if="oneOnOneCheckIn" />
              <Fa :icon="['fal', 'circle-o']" class="text-base primary" v-if="oneOnOneAgendas" />
              <Fa :icon="['fal', 'hand-point-up']" class="text-base primary" v-if="oneOnOneActionItems" />
              <RetroStatisticActive :width="14" v-if="oneOnOneRetrospectiveStats" />
              <HistoryActive :width="14" v-if="oneOnOneHistories" />
              <CoachingActive :width="14" v-if="oneOnOneCoaching" />
              <FrameworkActive :width="14" v-if="oneOnOneFrameworks" />
              <TaskPriority class="primary" :width="14" v-if="oneOnOneTaskPriorities" />
              <OKRx isActive :width="14" v-if="oneOnOneOKRx" />
              <Teramind isActive :width="14" v-if="oneOnOneTeramind" />
            </template>
            <template v-else-if="actionableType == Model.WinWinReport && modularizedMatchedMacroIcon">
              <HuddleIcon isActive
                :class="winWinReportHuddleStatistics ? (winWinReportHuddleStatistics ? 'primary' : 'white') : 'gray-dark'"
                :width="14" v-if="winWinReportHuddleStatistics" />
              <OKRx isActive :width="14" v-if="winWinReportOKRx" />
              <TsdFeedback isActive :width="14" v-if="winWinReportTsdFeedback" />
              <CallToActionIcon isActive :width="14" v-if="winWinReportActionItems" />
              <DesignFutureIcon isActive :width="14" v-if="winWinReportDesignedFuture" />
              <RetroStatisticActive :width="14" v-if="winWinReportRetrospectiveStats" />
              <OneOnOneStatisticActive :width="14" v-if="oneOnOneRetrospectiveStats" />
              <WinWinAgreementIcon :width="14" v-if="winWinReportOneOnOneStats" />
              <Teramind isActive :width="14" v-if="winWinReportTeramind" />
            </template>
            <template v-else-if="actionableType == Model.Retrospective && modularizedMatchedMacroIcon">
              <Introduction class="primary" :width="20" :height="20" v-if="retrospectiveIntroduction" />
              <ActionItem class="primary" :width="14" v-if="retrospectiveActionItems" />
              <RetroEntry class="primary" :width="16" :height="15" v-if="retrospectiveEntries" />
              <Vote class="primary" :width="16" v-if="retrospectiveVoting" />
            </template>
            <div class="text-ellipsis whitespace-nowrap overflow-hidden">{{ modularizedMatchedMacroLabel }}</div>
          </div>
        </div>
        <div class="interval text-primary text-base font-semibold">
          {{ useDateFormatter().convertSecondsToMinutes(transcription.start) }}
        </div>
      </div>
      <div class="!w-full">
        <div class="flex items-start space-x-2">
          <div v-if="user" v-tippy="`${user.profile?.full_name}`">
            <UserAvatar :user="user" class="ml-2" />
          </div>
          <div class="bg-gray-100 rounded p-2 text-base text-gray-800 break-words !w-full">
            {{ transcription.text }}
          </div>
        </div>
        <div class="flex text-sm text-gray-400 justify-end">
          {{ useDateFormatter().convertTimestampToReadableDate(transcription.timestamp) }}
        </div>
      </div>
    </div>
    <div v-else class="flex items-start">
      <div class="flex items-center space-x-2">
        <div class="bg-blue-100 p-1 px-2 text-primary text-sm font-semibold rounded w-[150px]"
          v-tippy="`${modularizedMatchedMacroLabel}`">
          <div class="flex space-x-2 items-center justify-center">
            <template v-if="actionableType == Model.Huddle && modularizedMatchedMacroIcon">
              <TaskPriority class="primary" width="14" v-if="huddlePriority" />
              <OKRx isActive width="14" v-if="huddleOKRx" />
              <PowerMoveNormal class="primary" width="14" v-if="huddlePowerMoves" />
              <KpiNormal isActive width="14" v-if="huddleKPI" />
              <Fa :icon="['fas', 'clock']" class="text-base primary" v-if="huddleHistory" />
            </template>
            <template v-else-if="actionableType == Model.OneOnOne && modularizedMatchedMacroIcon">
              <Fa :icon="['fal', 'video']" class="text-base primary" v-if="oneOnOneMain" />
              <Fa :icon="['fal', 'user-check']" class="text-base primary" v-if="oneOnOneCheckIn" />
              <Fa :icon="['fal', 'circle-o']" class="text-base primary" v-if="oneOnOneAgendas" />
              <Fa :icon="['fal', 'hand-point-up']" class="text-base primary" v-if="oneOnOneActionItems" />
              <RetroStatisticActive :width="14" v-if="oneOnOneRetrospectiveStats" />
              <HistoryActive :width="14" v-if="oneOnOneHistories" />
              <CoachingActive :width="14" v-if="oneOnOneCoaching" />
              <FrameworkActive :width="14" v-if="oneOnOneFrameworks" />
              <TaskPriority class="primary" :width="14" v-if="oneOnOneTaskPriorities" />
              <OKRx isActive :width="14" v-if="oneOnOneOKRx" />
              <Teramind isActive :width="14" v-if="oneOnOneTeramind" />
            </template>
            <template v-else-if="actionableType == Model.WinWinReport && modularizedMatchedMacroIcon">
              <HuddleIcon isActive
                :class="winWinReportHuddleStatistics ? (winWinReportHuddleStatistics ? 'primary' : 'white') : 'gray-dark'"
                :width="14" v-if="winWinReportHuddleStatistics" />
              <OKRx isActive :width="14" v-if="winWinReportOKRx" />
              <TsdFeedback isActive :width="14" v-if="winWinReportTsdFeedback" />
              <CallToActionIcon isActive :width="14" v-if="winWinReportActionItems" />
              <DesignFutureIcon isActive :width="14" v-if="winWinReportDesignedFuture" />
              <RetroStatisticActive :width="14" v-if="winWinReportRetrospectiveStats" />
              <OneOnOneStatisticActive :width="14" v-if="oneOnOneRetrospectiveStats" />
              <WinWinAgreementIcon :width="14" v-if="winWinReportOneOnOneStats" />
              <Teramind isActive :width="14" v-if="winWinReportTeramind" />
            </template>
            <template v-else-if="actionableType == Model.Retrospective && modularizedMatchedMacroIcon">
              <Introduction class="primary" :width="20" :height="20" v-if="retrospectiveIntroduction" />
              <ActionItem class="primary" :width="14" v-if="retrospectiveActionItems" />
              <RetroEntry class="primary" :width="16" :height="15" v-if="retrospectiveEntries" />
              <Vote class="primary" :width="16" v-if="retrospectiveVoting" />
            </template>
            <div class="text-ellipsis whitespace-nowrap overflow-hidden">{{ modularizedMatchedMacroLabel }}</div>
          </div>
        </div>
        <div class="interval text-primary text-base font-semibold">
          {{ useDateFormatter().convertSecondsToMinutes(transcription.start) }}
        </div>
      </div>
      <div class="!w-full">
        <div class="flex items-start space-x-2">
          <div v-if="user" v-tippy="`${user.profile?.full_name}`">
            <UserAvatar :user="user" class="ml-2" />
          </div>
          <div class="bg-gray-100 rounded p-2 text-base text-gray-800 break-words !w-full">
            {{ transcription.text }}
          </div>
        </div>
        <div class="flex text-sm text-gray-400 justify-end">
          {{ useDateFormatter().convertTimestampToReadableDate(transcription.timestamp) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, type PropType } from 'vue';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// enums
import Model from '@/enum/modules/Model';

// stores
import { authStore } from '@/stores/auth';
import { userStore } from '@/stores/user';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Huddle } from '@/types/Huddle/Huddle';
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

// huddle icons
import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue';
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue';
import PowerMoveNormal from '@/components/atomic-design/atoms/icons/huddle/PowerMoveNormal.vue';
import KpiNormal from '@/components/atomic-design/atoms/icons/huddle/KpiNormal.vue';

// 1:1 icons
import HistoryActive from '@/components/atomic-design/atoms/icons/oneOnOne/history-active.vue'
import RetroStatisticActive from '@/components/atomic-design/atoms/icons/retrospective/statistic-active.vue'
import CoachingActive from '@/components/atomic-design/atoms/icons/oneOnOne/coaching-active.vue'
import FrameworkActive from '@/components/atomic-design/atoms/icons/oneOnOne/framework-active.vue'
import Teramind from '@/components/atomic-design/atoms/icons/oneOnOne/teramind.vue'

// WIN:WIN icons
import HuddleIcon from '@/components/atomic-design/molecules/icons/sidebar/huddle.vue'
import TsdFeedback from '@/components/atomic-design/atoms/icons/macro/TsdFeedback.vue'
import CallToActionIcon from '@/components/atomic-design/atoms/icons/macro/CallToAction.vue'
import DesignFutureIcon from '@/components/atomic-design/atoms/icons/macro/DesignFuture.vue'
import OneOnOneStatisticActive from '@/components/atomic-design/atoms/icons/oneOnOne/statistic-active.vue'
import WinWinAgreementIcon from '@/components/atomic-design/atoms/icons/winWinReport/WinWinAgreementIcon.vue'

// Retrospective
import Introduction from '@/components/atomic-design/atoms/icons/retrospective/introduction.vue';
import ActionItem from '@/components/atomic-design/atoms/icons/retrospective/action-item.vue';
import RetroEntry from '@/components/atomic-design/atoms/icons/retrospective/entries.vue';
import Vote from '@/components/atomic-design/atoms/icons/retrospective/vote.vue';


interface Transcript {
  timestamp: number;
  start: number;
  end: number;
  user_id: number;
  text: string;
}

interface MacroEvent {
  timestamp: number;
  macro: string;
}

type ActionableData = OneOnOne | WinWinReport | Huddle | Retrospective | ReportOut;

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  actionableType: {
    type: String,
    required: true,
  },
  transcription: {
    type: Object as PropType<Transcript>,
    required: true,
  },
  sessionMacro: {
    type: Array as PropType<MacroEvent[]>,
    required: true,
  },
  selectedOptions: {
    type: Array,
    default: () => []
  }
});

const huddlePriority = ref(false);
const huddlePowerMoves = ref(false);
const huddleKPI = ref(false);
const huddleHistory = ref(false);
const huddleOKRx = ref(false);

const oneOnOneMain = ref(false);
const oneOnOneCheckIn = ref(false);
const oneOnOneAgendas = ref(false);
const oneOnOneOKRx = ref(false);
const oneOnOneTaskPriorities = ref(false);
const oneOnOneActionItems = ref(false);
const oneOnOneRetrospectiveStats = ref(false);
const oneOnOneCoaching = ref(false);
const oneOnOneFrameworks = ref(false);
const oneOnOneHistories = ref(false);
const oneOnOneTeramind = ref(false);

const winWinReportHuddleStatistics = ref(false);
const winWinReportOKRx = ref(false);
const winWinReportTsdFeedback = ref(false);
const winWinReportActionItems = ref(false);
const winWinReportDesignedFuture = ref(false);
const winWinReportRetrospectiveStats = ref(false);
const winWinReportOneOnOneStats = ref(false);
const winWinReportHistory = ref(false);
const winWinReportTeramind = ref(false);

const retrospectiveIntroduction = ref(false);
const retrospectiveEntries = ref(false);
const retrospectiveVoting = ref(false);
const retrospectiveActionItems = ref(false);

const reportOutsWins = ref(false);
const reportOutsOKRx = ref(false);
const reportOutsKPIs = ref(false);

const isSelf = computed(() => props.transcription.user_id == authStore().user?.user_id);
const user = computed(() => userStore().entries.find(i => i.user_id == props.transcription.user_id));

const matchedMacro = computed(() => {
  if (props.sessionMacro) {
    const transcriptTimestampMs = props.transcription.timestamp * 1000;

    const matchingMacro = props.sessionMacro
      ?.filter(macro => macro.timestamp <= transcriptTimestampMs)
      ?.reduce((prev, current) => {
        return transcriptTimestampMs - current.timestamp <
          transcriptTimestampMs - prev.timestamp
          ? current
          : prev;
      }); // Initial value for reduce

    return matchingMacro ? matchingMacro.macro : null;
  }
  return null;
});

// Computed property: Pure, without side effects
const modularizedMatchedMacroLabel = computed(() => {
  if (props.actionableType == Model.Huddle) {
    switch (matchedMacro.value) {
      case 'huddle.main.top_priorities':
        return 'Task Priorities';
      case 'huddle.main.power_moves':
        return 'Power Moves';
      case 'huddle.main.history':
        return 'Huddle History';
      case 'huddle.main.okrxs':
        return 'OKRx Scoreboards';
      case 'huddle.main.kpis':
        return 'KPIs';
    }
  } else if (props.actionableType == Model.OneOnOne) {
    switch (matchedMacro.value) {
      case 'one_on_one.main':
        return 'Main View';
      case 'one_on_one.check_in':
        return 'Check In';
      case 'one_on_one.agendas':
        return 'Agendas';
      case 'one_on_one.okrxs':
        return 'OKRx Scoreboards';
      case 'one_on_one.task_priorities':
        return 'Task Priorities';
      case 'one_on_one.action_items':
        return 'Action Items';
      case 'one_on_one.retrospective_stats':
        return 'Retrospective Statistics';
      case 'one_on_one.coaching':
        return 'Coaching Log';
      case 'one_on_one.frameworks':
        return 'Frameworks';
      case 'one_on_one.histories':
        return 'Histories';
      case 'one_on_one.teramind':
        return 'Teramind';
    }
  } else if (props.actionableType == Model.WinWinReport) {
    switch (matchedMacro.value) {
      case 'win_win_report.huddle_statistics':
        return 'Huddle Statistics';
      case 'win_win_report.okrx':
        return 'OKRx Scoreboards';
      case 'win_win_report.tsd_feedback':
        return 'TSD Feedback';
      case 'win_win_report.action_items':
        return 'Action Items';
      case 'win_win_report.designed_future':
        return 'Designed Future';
      case 'win_win_report.retrospective_stats':
        return 'Retrospective Statistics';
      case 'win_win_report.one_on_one_stats':
        return '1:1 Statistics';
      case 'win_win_report.history':
        return 'History';
      case 'win_win_report.teramind':
        return 'Teramind';
    }
  } else if (props.actionableType == Model.Retrospective) {
    switch (matchedMacro.value) {
      case 'retrospective.introduction':
        return 'Introduction';
      case 'retrospective.entries':
        return 'Entries';
      case 'retrospective.voting':
        return 'Voting';
      case 'retrospective.action_items':
        return 'Action Items';
    }
  } else if (props.actionableType == Model.ReportOut) {
    switch (matchedMacro.value) {
      case 'report_outs.wins':
        return 'Wins';
      case 'report_outs.okrxs':
        return 'OKRx Scoreboards';
      case 'report_outs.kpis':
        return 'KPIs';
    }
  }


  return null;
});

// Watcher: Handles the side effects
watch(matchedMacro, (newVal) => {
  if (props.actionableType == Model.Huddle) {
    huddlePriority.value = newVal === 'huddle.main.top_priorities';
    huddlePowerMoves.value = newVal === 'huddle.main.power_moves';
    huddleHistory.value = newVal === 'huddle.main.history';
    huddleOKRx.value = newVal === 'huddle.main.okrxs';
    huddleKPI.value = newVal === 'huddle.main.kpis';
  } else if (props.actionableType == Model.OneOnOne) {
    oneOnOneMain.value = newVal === 'one_on_one.main';
    oneOnOneCheckIn.value = newVal === 'one_on_one.check_in';
    oneOnOneAgendas.value = newVal === 'one_on_one.agendas';
    oneOnOneOKRx.value = newVal === 'one_on_one.okrxs';
    oneOnOneTaskPriorities.value = newVal === 'one_on_one.task_priorities';
    oneOnOneActionItems.value = newVal === 'one_on_one.action_items';
    oneOnOneRetrospectiveStats.value = newVal === 'one_on_one.retrospective_stats';
    oneOnOneCoaching.value = newVal === 'one_on_one.coaching';
    oneOnOneFrameworks.value = newVal === 'one_on_one.frameworks';
    oneOnOneHistories.value = newVal === 'one_on_one.histories';
    oneOnOneTeramind.value = newVal === 'one_on_one.teramind';
  } else if (props.actionableType == Model.WinWinReport) {
    winWinReportHuddleStatistics.value = newVal === 'win_win_report.huddle_statistics';
    winWinReportOKRx.value = newVal === 'win_win_report.okrx';
    winWinReportTsdFeedback.value = newVal === 'win_win_report.tsd_feedback';
    winWinReportActionItems.value = newVal === 'win_win_report.action_items';
    winWinReportDesignedFuture.value = newVal === 'win_win_report.designed_future';
    winWinReportRetrospectiveStats.value = newVal === 'win_win_report.retrospective_stats';
    winWinReportOneOnOneStats.value = newVal === 'win_win_report.one_on_one_stats';
    winWinReportHistory.value = newVal === 'win_win_report.history';
    winWinReportTeramind.value = newVal === 'win_win_report.teramind';
  } else if (props.actionableType == Model.Retrospective) {
    retrospectiveIntroduction.value = newVal === 'retrospective.introduction';
    retrospectiveEntries.value = newVal === 'retrospective.entries';
    retrospectiveVoting.value = newVal === 'retrospective.voting';
    retrospectiveActionItems.value = newVal === 'retrospective.action_items';
  } else if (props.actionableType == Model.ReportOut) {
    reportOutsWins.value = newVal === 'report_outs.wins';
    reportOutsOKRx.value = newVal === 'report_outs.okrxs';
    reportOutsKPIs.value = newVal === 'report_outs.kpis';
  }
}, { immediate: true });

// Pure computed property for the icon state
const modularizedMatchedMacroIcon = computed(() => {
  if (props.actionableType == Model.Huddle) {
    return (
      huddlePriority.value ||
      huddlePowerMoves.value ||
      huddleHistory.value ||
      huddleOKRx.value ||
      huddleKPI.value
    );
  } else if (props.actionableType == Model.OneOnOne) {
    return (
      oneOnOneMain.value ||
      oneOnOneCheckIn.value ||
      oneOnOneAgendas.value ||
      oneOnOneOKRx.value ||
      oneOnOneTaskPriorities.value ||
      oneOnOneActionItems.value ||
      oneOnOneRetrospectiveStats.value ||
      oneOnOneCoaching.value ||
      oneOnOneFrameworks.value ||
      oneOnOneHistories.value ||
      oneOnOneTeramind.value);
  } else if (props.actionableType == Model.WinWinReport) {
    return (
      winWinReportHuddleStatistics.value ||
      winWinReportOKRx.value ||
      winWinReportTsdFeedback.value ||
      winWinReportActionItems.value ||
      winWinReportDesignedFuture.value ||
      winWinReportRetrospectiveStats.value ||
      winWinReportOneOnOneStats.value ||
      winWinReportHistory.value ||
      winWinReportTeramind.value
    );
  } else if (props.actionableType == Model.Retrospective) {
    return (
      retrospectiveIntroduction.value ||
      retrospectiveEntries.value ||
      retrospectiveVoting.value ||
      retrospectiveActionItems.value
    );
  } else if (props.actionableType == Model.ReportOut) {
    return (reportOutsWins.value || reportOutsOKRx.value || reportOutsKPIs.value);
  }
  return
});

// Check if the matchedMacro is in selectedOptions
const isSelectedMacro = computed(() => {
  if (props.selectedOptions) {
    return props.selectedOptions.some((option: any) => option.value === matchedMacro.value);
  }
  return false;
});
</script>
