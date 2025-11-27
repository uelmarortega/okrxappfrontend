<template>
  <div v-if="form" class="bg-gray-100 rounded dark:bg-black-600">
    <div class="p-3 flex items-center">
      <div class="mr-3 dark:text-white">
        <Fa :icon="['fad', 'messages']" />
      </div>
      <div class="dark:text-white">
        {{ form.title }}
      </div>
      <div class="ml-3 flex items-center gap-2">
        <router-link :to="link" class="text-blue-500 hover:underline">
          View
        </router-link>
        <Button @click="copyLink" color="light" class="!rounded-full dark:!bg-black-600 dark:!border-gray-600 dark:text-black-400" size="sm" v-tippy="'<div class=\'text-center\'><div>Copy Link</div><div class=\'text-sm\'>(Only those assigned can access this link.)</div></div>'">
          <Fa :icon="['fal', 'link']" />
        </Button>
      </div>
      <div class="ml-5" v-if="!tsdFeedbackForm.is_auto_assign_member">
        <button
          :class="isShowAssignees ? 'bg-gray-300 dark:bg-black-600 dark:text-white' : ''"
          class="px-1 rounded dark:text-black-400 dark:hover:text-white"
          @click="isShowAssignees = !isShowAssignees"
        >
          <Fa :icon="['fas', 'users']" />
        </button>
      </div>
    </div>
    <Assignees v-if="isShowAssignees" :tsdFeedbackForm="tsdFeedbackForm" />
    <div class="p-3">
      <TsdFeedbackFormUser
        class="mb-3"
        v-for="tsd_feedback_form_user in tsdFeedbackFormUsers"
        :key="tsd_feedback_form_user.tsd_feedback_form_user_id"
        :form="form"
        :userId="tsd_feedback_form_user.user_id"
        :isAbleToHideResponse="isAbleToHideResponse"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, ref } from 'vue'
import useClipboard from 'vue-clipboard3';
import { Button } from 'flowbite-vue'
import { useRouter } from 'vue-router';

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// stores
import { formStore } from '@/stores/form/form'
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user'
import { authStore } from '@/stores/auth'

// relative components
import TsdFeedbackFormUser from './components/TsdFeedbackFormUser/index.vue'
import Assignees from './components/Assignees/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  }
})

const router = useRouter()

// states
const isShowAssignees = ref(false)

// computed
const form = computed(() =>
  formStore().entries.find((i) => i.form_id === props.tsdFeedbackForm.form_id)
)
const tsdFeedbackFormUsers = computed(() =>
  tsdFeedbackFormUserStore().entries.filter(
    (i) => i.tsd_feedback_form_id === props.tsdFeedbackForm.tsd_feedback_form_id
  )
)
const link = computed(() => {
  return { name: 'tsd_feedback_form', params: { win_win_report_id: props.winWinReport.win_win_report_id, tsd_feedback_form_id: props.tsdFeedbackForm.tsd_feedback_form_id } }
})

const isLeader = computed(() => props.winWinReport.facilitator_id === authStore().user?.user_id)

const isAbleToHideResponse = computed(() => {
  return form.value?.title.includes('Team Feedback') && isLeader.value
})

// methods
function copyLink() {
  useClipboard().toClipboard(import.meta.env.VITE_APP_URL+router.resolve(link.value).href)

  toast.success('Link copied', {
    position: 'top-right',
  })
}
</script>
