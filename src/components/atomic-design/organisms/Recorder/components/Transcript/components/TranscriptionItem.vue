<template>
  <div v-if="isSelectedMacro" class="py-1">
    <div v-if="isSelf" class="flex items-start">
      <div class="flex items-center space-x-2">
        <div class="p-1 px-2 text-primary bg-blue-100 text-sm font-semibold rounded w-[150px]">
          <div class="flex space-x-2 items-center">
            <template v-if="actionableType == Model.Huddle && modularizedMatchedMacroIcon">
              <TaskPriority class="primary" width="14" v-if="huddlePriority" />
              <OKRx isActive width="14" v-if="huddleOKRx" />
              <PowerMoveNormal class="primary" width="14" v-if="huddlePowerMoves" />
              <KpiNormal isActive width="14" v-if="huddleKPI" />
              <Fa :icon="['fas', 'clock']" class="text-base primary" v-if="huddleHistory" />
            </template>
            <div>{{ modularizedMatchedMacroLabel }}</div>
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
        <div class="p-1 px-2 text-primary bg-blue-100 text-sm font-semibold rounded w-[150px]">
          <div class="flex space-x-2 items-center">
            <template v-if="actionableType == Model.Huddle && modularizedMatchedMacroIcon">
              <TaskPriority class="primary" width="14" v-if="huddlePriority" />
              <OKRx isActive width="14" v-if="huddleOKRx" />
              <PowerMoveNormal class="primary" width="14" v-if="huddlePowerMoves" />
              <KpiNormal isActive width="14" v-if="huddleKPI" />
              <Fa :icon="['fas', 'clock']" class="text-base primary" v-if="huddleHistory" />
            </template>
            <div>{{ modularizedMatchedMacroLabel }}</div>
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
import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue';
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue';
import PowerMoveNormal from '@/components/atomic-design/atoms/icons/huddle/PowerMoveNormal.vue';
import KpiNormal from '@/components/atomic-design/atoms/icons/huddle/KpiNormal.vue';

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

const isSelf = computed(() => props.transcription.user_id == authStore().user?.user_id);
const user = computed(() => userStore().entries.find(i => i.user_id == props.transcription.user_id));

const matchedMacro = computed(() => {
  if (props.sessionMacro) {
    const transcriptTimestampMs = props.transcription.timestamp * 1000;

    const matchingMacro = props.sessionMacro
      .filter(macro => macro.timestamp <= transcriptTimestampMs)
      .reduce((prev, current) => {
        return transcriptTimestampMs - current.timestamp <
          transcriptTimestampMs - prev.timestamp
          ? current
          : prev;
      });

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
  }
}, { immediate: true });

// Pure computed property for the icon state
const modularizedMatchedMacroIcon = computed(() => {
  return huddlePriority.value || huddlePowerMoves.value || huddleHistory.value || huddleOKRx.value || huddleKPI.value;
});

// Check if the matchedMacro is in selectedOptions
const isSelectedMacro = computed(() => {
  if (props.selectedOptions) {
    return props.selectedOptions.some((option: any) => option.value === matchedMacro.value);
  }
  return false;
});
</script>
