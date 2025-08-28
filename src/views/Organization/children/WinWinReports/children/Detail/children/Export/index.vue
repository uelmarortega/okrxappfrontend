<template>
  <div v-if="winWinReport.status === 'completed'">
    <div class="spinner-overlay" v-if="winWinReportStore().isExportPdfDownloaded">
      <Spinner color="purple" size="10" />
      <div>
        <h2 class="text-lg font-medium ml-2 dark:text-white">Exporting...</h2>
      </div>
    </div>
    <div class="export" v-if="anyFilterTrue" ref="previewContainer">
      <div class="detailed-info text-center mb-6" style="display: none;">
        <h2 class="text-md capitalize font-medium mb-3">{{ winWinReport?.name || winWinReport?.review_type || `WIN:WIN
          Review` }}</h2>
        <div class="border">
          <div class="grow pb-4 border-b text-center">
            <div class="text-lg font-semibold text-center">
              {{ member?.profile?.full_name }}
            </div>
            <span class="text-gray-500"> Member </span>
          </div>
          <div class="flex border-b">
            <div class="flex-1 p-3 border-r">
              <span class="text-gray-500"> Position: </span>
              <span class="font-semibold">
                {{ member?.profile?.role }}
              </span>
            </div>
            <div class="flex-1 p-3 border-r">
              <span class="text-gray-500"> Client: </span>
              <span class="font-semibold"> GoTeam Inc. </span>
            </div>
            <div class="flex-1 p-3">
              <span class="text-gray-500"> Employment Start Date: </span>
              <span class="font-semibold">
                {{ useDateFormatter().formatDate(winWinReport?.employment_date) }}
              </span>
            </div>
          </div>
          <div class="flex">
            <div class="flex-1 p-3 border-r">
              <span class="text-gray-500"> Employment Category: </span>
              <span class="font-semibold">
                {{ member?.employment_profile?.employment_category || '--' }}
              </span>
            </div>
            <div class="flex-1 flex p-3 border-r">
              <div class="text-gray-500">Reviewer / Facilitator:</div>
              {{ facilitator }}
            </div>
            <div class="flex-1 p-3">
              <span class="text-gray-500"> Period Covered (for this report): </span>
              <span class="font-semibold">
                {{ useDateFormatter().formatDate(winWinReport.period_start_date) }} -
                {{ useDateFormatter().formatDate(winWinReport.period_end_date) }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div :class="{ 'grid-container grid grid-cols-2 gap-4': !winWinReportStore().isExportPdfDownloaded }">
        <div class="flex flex-col space-y-4">
          <div class="border bg-white macro dark:border-gray-600 dark:bg-black-600/50"
            v-if="filterExportForm.note && hasPermission(authStore().user?.user_id, winWinReport)">
            <div class="p-4 overflow-auto">
              <h2 class="text-lg font-medium mb-2 dark:text-white">
                Keep Notes
              </h2>
              <Notes :winWinReport="winWinReport" :winWinReportId="winWinReport.win_win_report_id"
                :session="currentSession" isExport />
            </div>
          </div>
          <div class="border bg-white macro dark:border-gray-600 dark:bg-black-600/50" v-if="filterExportForm.huddleStat">
            <div class="p-4 overflow-auto">
              <HuddleStatistic :winWinReport="winWinReport" isExport />
            </div>
          </div>
          <div class="border bg-white macro dark:border-gray-600 dark:bg-black-600/50" v-if="filterExportForm.feedback">
            <div class="p-4 overflow-auto">
              <h2 class="text-lg font-medium mb-2 dark:text-white">
                360 Degree Feedback
              </h2>
              <TsdFeedback :winWinReport="winWinReport" isExport />
            </div>
          </div>
          <div class="border bg-white macro dark:border-gray-600 dark:bg-black-600/50" v-if="filterExportForm.retroStat">
            <div class="p-4 overflow-auto">
              <RetroStat :winWinReport="winWinReport" isExport />
            </div>
          </div>
        </div>
        <div class="flex flex-col space-y-4" :class="{ 'pt-4': winWinReportStore().isExportPdfDownloaded }">
          <div class="border bg-white macro dark:border-gray-600 dark:bg-black-600/50" v-if="filterExportForm.scoreboard">
            <div class="p-4 overflow-auto">
              <Scoreboard :winWinReport="winWinReport" isExport />
            </div>
          </div>
          <!-- @vue-ignore -->
          <div class="border bg-white macro dark:border-gray-600 dark:bg-black-600/50" v-if="filterExportForm.designedFuture">
            <div class="p-4 overflow-auto">
              <DesignedFuture :winWinReport="winWinReport" isExport />
            </div>
          </div>
          <!-- @vue-ignore -->
          <div class="border bg-white macro dark:border-gray-600 dark:bg-black-600/50" v-if="filterExportForm.callToAction">
            <div class="p-4 overflow-auto">
              <CallToAction :winWinReport="winWinReport" isExport />
            </div>
          </div>
          <div class="border bg-white macro dark:border-gray-600 dark:bg-black-600/50" v-if="filterExportForm.oneOnOneStat">
            <div class="p-4 overflow-auto">
              <OneOnOneStat :winWinReport="winWinReport" isExport />
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-col my-4 macro" v-if="filterExportForm.winWin">
        <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50">
          <div class="p-4 overflow-auto">
            <WinWinHistory :winWinReport="winWinReport" isExport />
          </div>
        </div>
      </div>
      <div class="flex flex-col my-4" v-if="filterExportForm.clientReport">
        <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50">
          <div class="p-4 overflow-auto">
            <ClientReport :winWinReport="winWinReport" />
          </div>
        </div>
      </div>
      <div class="flex flex-col my-4" style="page-break-inside: avoid;">
        <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50">
          <div class="p-4 overflow-auto">
            <Signature :winWinReport="winWinReport" class="signature-info" />
          </div>
        </div>
      </div>
    </div>
    <div v-else class="absolute-center text-center dark:text-black-400">
      <div class="text-gray-400 mb-3 dark:text-black-400">
        <Fa :icon="['fas', 'empty-set']" class="text-[50px]" />
      </div>
      <div>
        <div class="font-medium text-[20px]">No macros selected</div>
        <div class="mb-3 text-[16px]">
          Please select at least one to export.
        </div>
      </div>
    </div>
  </div>
  <div v-else class="!absolute w-full h-full bg-white rounded border">
    <UnableToAccessPage :title="'Access Restricted'"
      :description="'You might not have access to this page, or the WIN:WIN is not yet completed.'" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch } from 'vue'
import { format } from 'date-fns'

// @ts-ignore
import html2pdf from "html2pdf.js";
import { Spinner } from 'flowbite-vue';

// enums
import Model from '@/enum/modules/Model'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'
import { userStore } from '@/stores/user'

// common components
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

// relative components
import Notes from '../../components/Macros/components/WidgetContainer/components/NoteWidget/index.vue'
import HuddleStatistic from '../HuddleStatistics/index.vue'
import Scoreboard from '../Okrx/index.vue'
import TsdFeedback from '../TsdFeedback/children/Forms/index.vue'
import CallToAction from '../ActionItems/index.vue'
import DesignedFuture from '../DesignedFuture/index.vue'
import RetroStat from '../RetrospectiveStatistics/index.vue'
import OneOnOneStat from '../OneOnOneStatistics/index.vue'
import WinWinHistory from '../History/index.vue'
import Signature from '../Signature/index.vue'
import ClientReport from '../ClientReport/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  filterExportForm: {
    type: Object,
    required: true
  },
})
const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) => i.sessionable_id === props.winWinReport.win_win_report_id && i.sessionable_type === Model.WinWinReport && i.session_date === format(winWinReportStore().currentDate, 'yyyy-MM-dd')
  )
)
const busy = ref(false)
const previewContainer: any = ref(null)
const anyFilterTrue = computed(() => {
  for (const key in props.filterExportForm) {
    // @ts-ignore
    if (props.filterExportForm[key]) {
      return true;
    }
  }
  return false;
});
const exportNameFormatter = computed(() => {
  // Replace spaces with hyphens
  return props.winWinReport?.name.replace(/\s+/g, '-');
});
const member = computed(() => {
  return userStore().entries.find((i) => i.user_id === (props.winWinReport ? props.winWinReport.user_id : null));
});
// @ts-ignore
const facilitator = computed(() => props.winWinReport.facilitator?.profile?.full_name)

function handleDownload() {
  busy.value = true;
  // const element = previewContainer.value.$el;
  const element = document.querySelector<HTMLElement>('.export');
  const filename = `win-win-session-export_${exportNameFormatter.value}.pdf`
  const options = {
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, allowTaint: true },
    jsPDF: { unit: 'pt', format: 'legal', orientation: 'portrait' },
    pagebreak: { after: ".macro" },
    margin: 20,
  };

  const originalStyles = {};
  const storeOriginalStyles = (elements: any) => {
    elements?.forEach((el: any) => {
      // @ts-ignore
      originalStyles[el] = {
        paddingTop: el.style.paddingTop,
        paddingBottom: el.style.paddingBottom,
        paddingLeft: el.style.paddingLeft,
        paddingRight: el.style.paddingRight,
      };
    });
  };

  const restoreOriginalStyles = (elements: any) => {
    elements?.forEach((el: any) => {
      // @ts-ignore
      const originalStyle = originalStyles[el];
      if (originalStyle) {
        Object.assign(el.style, originalStyle);
      }
    });
  };

  const selectElements = element?.querySelectorAll('select');
  const detailedInfoElement = element?.querySelector('.detailed-info') as HTMLElement;
  storeOriginalStyles(selectElements);
  selectElements?.forEach(select => {
    select.style.paddingTop = '0';
    select.style.paddingLeft = '25px';
    select.style.paddingRight = '2px'
  })

  html2pdf().from(element).set(options).save().then(() => {
    setTimeout(() => {
      busy.value = false
      winWinReportStore().isExportPdfDownloaded = false
      restoreOriginalStyles(selectElements);
      detailedInfoElement.style.display = 'none';
    }, 500)
  });
}

function hasPermission(userId: any, winWinReport: WinWinReport) {
  const { facilitator_id, user_id } = winWinReport;
  return userId === facilitator_id || userId === user_id;
}

watch(() => winWinReportStore().isExportPdfDownloaded, (val) => {
  if (val) {
    handleDownload()
  }
}, { immediate: true })
</script>
<style lang="scss" scoped>
.spinner-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  background-color: rgba(255, 255, 255, 0.878);
}

.dark .spinner-overlay {
  background-color: #374151 !important;
  opacity: 0.9 !important;
}
</style>