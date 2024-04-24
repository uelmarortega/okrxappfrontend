<template>
  <div class="exportMacro w-[200px] ml-auto p-4 bg-white ">
    <div class="flex mb-2">
      <button @click="close" class="ml-auto" v-tippy="'Close export'"
        v-if="route.name != 'win_win_report.export_preview'">
        <Fa :icon="['fal', 'close']" class="text-[10px]" />
      </button>
    </div>
    <div class="text-base border rounded border-gray-500 p-2 mb-4">
      <Fa :icon="['fal', 'info-circle']" class="text-primary" /> <span>PDF exporting exclusively relies on
        the
        screen
        webpage.</span>
    </div>
    <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap">
      Select Macros to export:
    </h6>
    <div class="mt-3">
      <Switch v-model="filterExport.huddleStat" class="my-1">
        <Fa :icon="['fas', 'chart-user']" class="mr-2" />
        Huddle Statistics
      </Switch>
      <Switch v-model="filterExport.scoreboard" class="my-1">
        <OKRx class="absolute top-[50%] translate-y-[-50%] dark" width="15" />
        <span class="ml-[24px]">OKRX and Scoreboards</span>
      </Switch>
      <Switch v-model="filterExport.feedback" class="my-1">
        <TsdFeedback class="absolute top-[50%] translate-y-[-50%] dark" width="15" />
        360 Degree Feedback
      </Switch>
      <Switch v-model="filterExport.callToAction" class="my-1">
        <Fa :icon="['fal', 'hand-point-up']" class="mr-2" />
        <span class="ml-[24px]">Call to Action</span>
      </Switch>
      <Switch v-model="filterExport.retroStat" class="my-1"
        v-tippy="{ content: `${filterExport.retroStat ? '' : 'Retro stats disabled by default due to pagination'}`, placement: 'left' }">
        <RetroStatisticInActive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">Retro Stats</span>
      </Switch>
      <Switch v-model="filterExport.oneOnOneStat" class="my-1"
        v-tippy="{ content: `${filterExport.oneOnOneStat ? '' : '1:1 stats disabled by default due to pagination'}`, placement: 'left' }">
      </Switch>>
      <OneOnOneStatisticInActive class="absolute top-[50%] translate-y-[-50%]" :width="15" />
      <span class="ml-[24px]">1:1 Statistics</span>
      </Switch>
      <Switch v-model="filterExport.winWin" class="my-1">
        <WinWinAgreementIcon class="absolute top-[50%] translate-y-[-50%]" :width="15" />
        <span class="ml-[24px]">WIN:WIN Agreements History</span>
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
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// common components
import Switch from '@/components/atomic-design/atoms/Switch.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import TsdFeedback from '@/components/atomic-design/atoms/icons/macro/TsdFeedback.vue'
import RetroStatisticInActive from '@/components/atomic-design/atoms/icons/retrospective/statistic-inactive.vue'
import OneOnOneStatisticInActive from '@/components/atomic-design/atoms/icons/oneOnOne/statistic-inactive.vue'
import WinWinAgreementIcon from '@/components/atomic-design/atoms/icons/winWinReport/WinWinAgreementIcon.vue'

const route = useRoute()
const emits = defineEmits(['filterFormExport'])
const filterExport = ref({
  huddleStat: true,
  scoreboard: true,
  feedback: true,
  callToAction: true,
  retroStat: false,
  oneOnOneStat: false,
  winWin: true,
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
  winWinReportStore().toggleExport()
}
function download() {
  // @ts-ignore
  winWinReportStore().isExportPdfDownloaded = true
}
watch(() => filterExport.value, () => {
  emits('filterFormExport', filterExport.value)
}, { immediate: true })
</script>