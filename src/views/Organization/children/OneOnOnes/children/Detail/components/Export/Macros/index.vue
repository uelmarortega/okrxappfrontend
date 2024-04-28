<template>
  <div class="exportMacro w-[200px] ml-auto p-4 bg-white ">
    <div class="flex mb-2">
      <button @click="close" class="ml-auto" v-tippy="'Close export'" v-if="route.name != 'one_on_one.export_preview'">
        <Fa :icon="['fal', 'close']" class="text-[10px]" />
      </button>
    </div>

    <div class="text-base border rounded border-gray-500 p-2 mb-4">
      <Fa :icon="['fal', 'info-circle']" class="text-primary" /> <span>The PDF export captures only the content
        currently displayed on your screen.</span>
    </div>

    <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap">
      Select Macros to export:
    </h6>

    <div class="mt-3">
      <Switch v-model="filterExport.note" class="my-1">
        <Fa :icon="['fad', 'notes']" class="mr-2" />
        Keep Notes
      </Switch>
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
      <Switch v-model="filterExport.retroStat" class="my-1"
        v-tippy="{ content: `${filterExport.retroStat ? '' : 'Retro stats disabled by default due to pagination'}`, placement: 'left' }">
        <RetroStatisticInActive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">Retro Stats</span>
      </Switch>
      <Switch v-model="filterExport.coachingLog" class="my-1">
        <CoachingInactive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">Coaching Log</span>
      </Switch>
      <Switch v-model="filterExport.framework" class="my-1"
        v-tippy="{ content: `${filterExport.framework ? '' : 'Frameworks disabled by default due to pagination'}`, placement: 'left' }">
        <FrameworkInActive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">Frameworks</span>
      </Switch>
      <Switch v-model="filterExport.history" class="my-1">
        <HistoryInActive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">1:1 History</span>
      </Switch>
    </div>

    <div class="mt-3">
      <button v-if="route.name === 'one_on_one.export_preview'"
        class="w-full py-1 px-2 text-sm focus:outline-none focus:ring-2 rounded text-center text-white"
        :class="!anyFilterTrue ? 'border-gray-300 bg-gray-300' : 'focus:ring-blue-300 border border-blue-500 bg-primary'"
        v-tippy="{ placement: 'bottom', content: 'Export and download' }" :disabled="!anyFilterTrue" @click="download">
        <Fa class="mr-2" :icon="['fal', 'download']" />
        Export to PDF
      </button>
      <router-link :to="{ name: 'one_on_one.export_preview', query: route.query }" custom
        v-slot="{ route, href, navigate }" v-else>
        <button :href="href" @click="(evt) => { navigate(evt) }"
          class="w-full py-1 px-2 text-sm focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white border border-blue-500 bg-primary"
          v-tippy="{ placement: 'bottom', content: 'Preview export' }">
          <Fa class="mr-2" :icon="['fal', 'eye']" />
          Preview
        </button>
      </router-link>
    </div>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router'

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

const route = useRoute()
const emits = defineEmits(['filterFormExport'])
const filterExport = ref({
  note: true,
  checkIn: true,
  agenda: true,
  scoreboard: true,
  taskPriority: true,
  actionItem: true,
  retroStat: false,
  coachingLog: true,
  framework: false,
  history: true,
})

const anyFilterTrue = computed(() => {
  for (const key in filterExport.value) {
    // @ts-ignore
    if (filterExport.value[key]) {
      return true;
    }
  }
  return false;
});

function close() {
  // @ts-ignore
  oneOnOneStore().toggleExport()
}

function download() {
  // @ts-ignore
  oneOnOneStore().isExportPdfDownloaded = true
}

watch(() => filterExport.value, () => {
  emits('filterFormExport', filterExport.value)
}, { immediate: true })

</script>