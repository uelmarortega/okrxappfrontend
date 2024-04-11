<template>
  <div class="exportMacro w-[200px] ml-auto p-4 bg-white ">
    <div class="flex">
      <button @click="close" class="ml-auto" v-tippy="'Close export'">
        <Fa :icon="['fal', 'close']" class="text-[10px]" />
      </button>
    </div>

    <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap">
      Select Macros to export:
    </h6>

    <div class="mt-4">
      <Switch v-model="filterExport.checkIn" class="my-1">
        <Fa :icon="['fal', 'user-check']" class="mr-2" />
        Check In
      </Switch>
      <Switch v-model="filterExport.agenda" class="my-1">
        <Fa :icon="['fal', 'circle-o']" class="mr-2" />
        Agenda
      </Switch>
      <Switch v-model="filterExport.scoreboard" class="my-1">
        <OKRx class="absolute top-[50%] translate-y-[-50%] dark" width="15" />
        <span class="ml-[24px]">Scoreboards</span>
      </Switch>
      <Switch v-model="filterExport.taskPriority" class="my-1">
        <TaskPriority class="absolute top-[50%] translate-y-[-50%] dark" width="15" />
        <span class="ml-[24px]">Task Priorities</span>
      </Switch>
      <Switch v-model="filterExport.actionItem" class="my-1">
        <Fa :icon="['fal', 'hand-point-up']" class="mr-2" />
        Action Items
      </Switch>
      <Switch v-model="filterExport.retroStat" class="my-1">
        <RetroStatisticInActive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">Retro Stats</span>
      </Switch>
      <Switch v-model="filterExport.coachingLog" class="my-1">
        <CoachingInactive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">Coaching Log</span>
      </Switch>
      <Switch v-model="filterExport.framework" class="my-1">
        <FrameworkInActive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">Framework</span>
      </Switch>
      <Switch v-model="filterExport.history" class="my-1">
        <HistoryInActive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">1:1 History</span>
      </Switch>
    </div>

    <div class="mt-3">
      <button
        class="w-full py-1 px-2 text-sm focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white border border-blue-500 bg-primary">
        <Fa class="mr-2" :icon="['fal', 'download']" />
        Export to PDF
      </button>
    </div>

  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import Switch from '@/components/atomic-design/atoms/Switch.vue'

import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import HistoryInActive from '@/components/atomic-design/atoms/icons/oneOnOne/history-inactive.vue'
import FrameworkInActive from '@/components/atomic-design/atoms/icons/oneOnOne/framework-inactive.vue'
import CoachingInactive from '@/components/atomic-design/atoms/icons/oneOnOne/coaching-inactive.vue'
import RetroStatisticInActive from '@/components/atomic-design/atoms/icons/retrospective/statistic-inactive.vue'


const filterExport = ref({
  checkIn: true,
  agenda: true,
  scoreboard: true,
  taskPriority: true,
  actionItem: true,
  retroStat: true,
  coachingLog: true,
  framework: true,
  history: true,
})

function close() {
  // @ts-ignore
  oneOnOneStore().toggleExport()
}

</script>