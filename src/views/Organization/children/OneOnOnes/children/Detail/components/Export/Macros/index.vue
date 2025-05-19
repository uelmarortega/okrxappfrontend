<template>
  <div class="exportMacro w-[250px] ml-auto p-4 bg-white dark:bg-black-700 dark:border-l-gray-600">
    <div class="text-base border rounded border-gray-500 p-2 mb-4 dark:border-gray-600 dark:text-black-400">
      <Fa :icon="['fal', 'info-circle']" class="text-primary dark:text-white" /> <span>The PDF export captures only the content
        currently displayed on your screen.</span>
    </div>
    <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap dark:text-black-400">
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
      <Switch v-model="filterExport.taskPriority" class="my-1" v-if="isMacroEnabled(MacroName.top_priorities)">
        <TaskPriority :width="15" class="absolute top-[50%] translate-y-[-50%]" :class="{'gray' : isDark}"/>  
        <span class="ml-[24px]">Task Priorities</span>
      </Switch>
      <!-- <Switch v-model="filterExport.actionItem" class="my-1">
        <Fa :icon="['fal', 'hand-point-up']" class="mr-2" />
        Action Items
      </Switch> -->
      <Switch v-model="filterExport.retroStat" class="my-1"
        v-tippy="{ content: `${filterExport.retroStat ? '' : 'Retro stats disabled by default due to pagination'}`, placement: 'left' }" v-if="isMacroEnabled(MacroName.retro_stats)">
        <RetrospectiveStatistic :width="15" class="absolute top-[50%] translate-y-[-50%]" :class="{'gray' : isDark}"/>  
        <span class="ml-[24px]">Retro Stats</span>
      </Switch>
      <Switch v-model="filterExport.coachingLog" class="my-1" v-if="isMacroEnabled(MacroName.coaching_log)">
        <Coaching :width="15" class="absolute top-[50%] translate-y-[-50%]" :class="{'gray' : isDark}"/>  
        <span class="ml-[24px]">Coaching Log</span>
      </Switch>
      <Switch v-model="filterExport.framework" class="my-1"
        v-tippy="{ content: `${filterExport.framework ? '' : 'Frameworks disabled by default due to pagination'}`, placement: 'left' }" v-if="isMacroEnabled(MacroName.frameworks)">
        <Framework :width="15" class="absolute top-[50%] translate-y-[-50%]" :class="{'gray' : isDark}"/>  
        <span class="ml-[24px]">Frameworks</span>
      </Switch>
      <Switch v-model="filterExport.history" class="my-1" v-if="isMacroEnabled(MacroName.room_history)">
        <History class="absolute top-[50%] translate-y-[-50%]" :width="15" :is-dark="isDark" />
        <span class="ml-[24px]">1:1 History</span>
      </Switch>
    </div>
    <div class="border-t mt-3 dark:border-t-gray-600"></div>
    <div class="mt-3">
      <button v-if="route.name === 'one_on_one.export_preview'"
        class="w-full py-1 px-2  focus:outline-none focus:ring-2 rounded text-center text-white"
        :class="!anyFilterTrue ? 'border-gray-300 bg-gray-300' : 'focus:ring-blue-300 border border-blue-500 bg-primary'"
        v-tippy="{ placement: 'bottom', content: 'Export and download' }" :disabled="!anyFilterTrue" @click="download">
        <Fa class="mr-2" :icon="['fal', 'download']" />
        Export to PDF
      </button>
    </div>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { useThemeStore } from '@/stores/theme/theme'
import { macrosStore } from '@/stores/macro/macros'

// common components
import Switch from '@/components/atomic-design/atoms/Switch.vue'

import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import History from '@/components/atomic-design/atoms/icons/oneOnOne/History.vue'
import Framework from '@/components/atomic-design/atoms/icons/oneOnOne/Framework.vue'
import Coaching from '@/components/atomic-design/atoms/icons/oneOnOne/Coaching.vue'
import RetrospectiveStatistic from '@/components/atomic-design/atoms/icons/retrospective/RetrospectiveStatistic.vue'

// enums
import Model from '@/enum/modules/Model'
import MacroName from '@/enum/modules/macro/MacroName'

const route = useRoute()
const emits = defineEmits(['filterFormExport'])
const filterExport = ref({
  note: true,
  checkIn: true,
  agenda: true,
  scoreboard: true,
  taskPriority: true,
  // actionItem: true,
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
const isDark = computed(() => useThemeStore().theme === "dark")
const macros = computed(() => macrosStore().entries.filter((i) => i.macroable_type === Model.OneOnOne && i.macroable_id === parseInt(route.params.one_on_one_id as string)))

function isMacroEnabled(name: string) {
  if (!macros.value) return true

  const macro = macros.value.find((i) => i.name === name)
  console.log('marcro', macro)
  if (!macro) {
    return false
  }
  console.log('marcro is_enabled', macro.is_enabled)
  return macro.is_enabled
}

function download() {
  // @ts-ignore
  oneOnOneStore().isExportPdfDownloaded = true
}

watch(() => filterExport.value, () => {
  emits('filterFormExport', filterExport.value)
}, { immediate: true })

</script>