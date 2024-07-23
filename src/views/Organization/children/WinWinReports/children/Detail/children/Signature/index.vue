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
              <Acknowledgement :winWinReport="winWinReport" :member="member" :leader="leader" class="mt-6" />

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

// stores
import { userSignatureStore } from '@/stores/user_signature/user_signature'
import { userStore } from '@/stores/user';
import { acknowledgementStore } from '@/stores/acknowledgement/acknowledgement'

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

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

const member = computed(() => userStore().entries.find((user) => user.user_id === props.winWinReport.user_id))
const leader = computed(() => userStore().entries.find((user) => user.user_id === props.winWinReport.facilitator_id))
const memberAndLeader = computed(() => {
  const combinedUsers = []
  if (member.value) combinedUsers.push(member.value)
  if (leader.value) combinedUsers.push(leader.value)
  return combinedUsers
})

// functions
async function fetch() {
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

// re-initialized signature here - ensuring it is loaded inside 
function fetchUserSignature() {
  userSignatureStore().get({
    params: {
      user_ids: [
        ...memberAndLeader.value.map(i => i.user_id)
      ],
    },
  })
}

onMounted(async () => {
  acknowledgementStore().listen(member.value?.user_id || 0)


  await fetch()
  fetchUserSignature()

  if (route.query.schedule_next) {
    shouldScheduleNextWinWin.value = true
  }
})

</script>
