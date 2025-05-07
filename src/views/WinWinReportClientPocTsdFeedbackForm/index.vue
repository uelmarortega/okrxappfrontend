<template>
  <div class="h-full relative bg-gray-100 dark:bg-black-900">
    <PerfectScrollbar class="!absolute p-4 w-full h-full">
      <div v-if="auth" class="flex max-w-[1140px] mx-auto mb-3">
        <div class="ml-auto flex items-center">
          <div class="text-gray-600 mr-2 dark:text-black-400">
            You are logged-in as:
          </div>
          <div class="flex items-center">
            <div class="mr-2">
              <UserAvatar :user="auth" />
            </div>
            <div>
              <div class="font-semibold dark:text-white">{{ auth?.profile?.full_name }}</div>
              <div class="text-gray-500 dark:text-black-400">{{ auth?.profile?.role }}</div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="winWinReport && isLoaded && !responseStatus" class="max-w-[1140px] mx-auto pb-6">
        <div class="text-lg font-semibold py-3 dark:text-white">
          {{ winWinReport.name }}
        </div>
        <WinWinReportDetails class="mb-3" :win-win-report="winWinReport" />

        <div class="flex justify-center gap-3 mb-5 mt-5">
          <Button activeClass="!bg-gray-200 dark:!bg-primary dark:text-white" :to="{ name: 'client_poc_tsd_feedback_form.forms' }" variant="light"
            class="rounded-full dark:!bg-black-600 dark:border-gray-600 dark:text-white">
            Feedback Form
          </Button>
          <Button activeClass="!bg-gray-200 dark:!bg-primary dark:text-white" :to="{ name: 'client_poc_tsd_feedback_form.value_ratings' }"
            variant="light" class="rounded-full dark:!bg-black-600 dark:border-gray-600 dark:text-white">
            Company Values Rating
          </Button>
        </div>

        <router-view v-if="tsdFeedbackForm && tsdFeedback" :winWinReport="winWinReport"
          :tsdFeedbackForm="tsdFeedbackForm" :tsdFeedback="tsdFeedback" :winWinClientPoc="winWinClientPoc" />
      </div>
      <div v-else-if="isLoaded && responseStatus == 403" class="absolute-center text-3xl" id="unable-to-access-page">
        <div class="text-center mb-3 text-warning">
          <Fa :icon="['fal', 'triangle-exclamation']" class="text-[100px]" />
        </div>
        <div class="text-center dark:text-black-400">
          Access Denied
          <div v-if="auth" class="text-sm text-gray-500 dark:text-black-400">
            You're account does not have access to this page.
            <div>
              <Button @click="login" variant="light" class="mt-3">
                Switch Account
              </Button>
            </div>
          </div>
          <div v-else class="text-sm text-gray-500 dark:text-black-400">
            Login is required to access this page. Please login to continue.
            <div>
              <Button @click="login" variant="light" class="mt-3 dark:!bg-primary dark:text-white">
                Login
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="responseStatus == 400" class="absolute-center text-3xl" id="unable-to-access-page">
        <div class="text-center mb-3 text-warning">
          <Fa :icon="['fal', 'triangle-exclamation']" class="text-[100px]" />
        </div>
        <div class="text-center dark:text-black-400">
          Page Not Found
          <div class="text-sm text-gray-500 dark:text-black-400">
            You might not have access to this page or it might have been deleted.
          </div>
        </div>
      </div>
    </PerfectScrollbar>
  </div>
</template>
<script lang="ts">
export default {
  layout: 'basic'
}
</script>

<script setup lang="ts">
// npm dependencies
import { onMounted, computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Cookies from 'js-cookie'

// stores
import { authStore } from '@/stores/auth'
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'
import { winWinClientPocStore } from '@/stores/win_win/win_win_client_poc'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
import WinWinReportDetails from './components/WinWinReportDetails/index.vue'

const route = useRoute()
const router = useRouter()

// states
const isLoaded = ref(false)
const responseStatus = ref()

// computed
const auth = computed(() => authStore().user)
const winWinClientPoc = computed(() => winWinClientPocStore().entries.find(i => i.uuid == route.params.uuid.toString()))
const winWinReport = computed(() =>
  winWinReportStore().entries.find(
    (i) => i.win_win_report_id == winWinClientPoc.value?.win_win_report_id
  )
)
const tsdFeedback = computed(() => tsdFeedbackStore().entries.find(i => i.tsd_feedback_id === winWinReport.value?.tsd_feedback_id))
const tsdFeedbackForm = computed(() =>
  tsdFeedbackFormStore().entries.find(
    (i) => i.tsd_feedback_form_id == winWinClientPoc.value?.tsd_feedback_form_id
  )
)

// methods
function fetchWinWinReport() {
  return winWinClientPocStore().fetchByUuid(route.params.uuid.toString())
    .catch((err) => {
      responseStatus.value = err.response.status
    })
}
function login() {
  Cookies.set('intended_url', route.path)
  if (auth.value) {
    authStore().logout()
    .then(() => {
      router.push({ name: 'login' })
    })
  } else {
    router.push({ name: 'login' })
  }
}

onMounted(async () => {
  await fetchWinWinReport()
  isLoaded.value = true
})
</script>
