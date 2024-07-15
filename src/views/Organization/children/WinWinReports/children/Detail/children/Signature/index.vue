<template>
  <div class="absolute w-full h-full bg-white rounded border flex flex-col">
    <div class="border-b p-3">
      <div class="font-semibold text-lg">{{
        shouldScheduleNextWinWin ? 'Schedule Next WIN:WIN Review' : 'Complete WIN:WIN Review'
      }}
      </div>
    </div>

    <div v-if="isLoaded" class="grow">
      <!-- User to choose whether or not to schedule the next WIN:WIN -->
      <div class="h-full flex flex-col">
        <div class="grow flex flex-col justify-center">
          <div>
            <div class="flex justify-center items-center">
              <div class="text-6xl text-gray-500">
                <Fa :icon="['fal', 'file-signature']" />
              </div>
            </div>
            <div class="p-3 text-center">
              <div class="font-semibold text-lg">Acknowledgement</div>
              <div class="text-sm text-gray-500">Please affix signature to indicate that both parties acknowledged this
                meeting.</div>

              <!-- ACKNOWLEDGEMENT -->
              <Acknowledgement :winWinReport="winWinReport" class="mt-6" />

              <div class="flex justify-center mt-3">
                <Button class="mr-2" @click="nextWinWinSchedule" :disabled="true">
                  Schedule next WIN:WIN Review
                  <Fa :icon="['fal', 'arrow-right']" class="ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else>
      <LoaderPlaceholder />
    </div>


  </div>

</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, computed } from 'vue';
import { Button, Spinner } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { userStore } from '@/stores/user';
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback';
import { addQuarters, format, parseISO, startOfQuarter } from 'date-fns';
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form';
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

// relative components
import Acknowledgement from './Acknowledgement/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})


// state
const shouldScheduleNextWinWin = ref()
const isLoaded = ref(false)
const router = useRouter()
const route = useRoute()

// functions
function fetch() {
  return winWinReportStore()
    .find(props.winWinReport.win_win_report_id, {
      // eager_loads: [
      //   'user.profile',
      //   'user.employmentProfile',
      //   'facilitator.profile',
      //   'winWinReportClient',
      //   'videoRoom',
      //   'todaysSession',
      //   'latestSession',
      //   'tsdFeedback.tsdFeedbackForms.tsdFeedbackFormUsers.user.profile',
      //   'winWinReportClient.organization',
      //   'schedule'
      // ],
    })
    .then(() => {
      isLoaded.value = true
    })
    .catch(() => {
      isLoaded.value = true
    })
}

function nextWinWinSchedule() {
  router.push({
    name: 'win_win_report.complete',
    params: { win_win_report_id: props.winWinReport.win_win_report_id }
  })
}



onMounted(async () => {
  await fetch()

  if (route.query.schedule_next) {
    shouldScheduleNextWinWin.value = true
  }
})

</script>
