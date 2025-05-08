<template>
  <div v-if="form" class="bg-gray-100 rounded dark:bg-black-600">
    <div class="p-3 flex">
      <div class="mr-3 dark:text-white">
        <Fa :icon="['fad', 'messages']" />
      </div>
      <div class="dark:text-white">
        Client Feedback
      </div>
    </div>

    <div class="p-3">
      <div class="bg-white rounded hover:shadow p-3 dark:bg-black-800/50">
        <div class="flex">
          <div class="flex" v-if="user">
            <UserAvatar :user="user" />
            <div class="pl-2">
              <div class="dark:text-white">
                {{ user.profile?.full_name }}
              </div>
              <div class="text-gray-500 text-sm dark:text-black-400">
                {{ user.profile?.role || 'Unassigned' }}
              </div>
            </div>
          </div>
          <div v-else-if="winWinClientPoc.first_name">
            <div>
              <div class="dark:text-white">
                {{ winWinClientPoc.first_name + ' ' + winWinClientPoc.last_name }}
              </div>
              <div class="text-gray-500 text-sm dark:text-black-400">
                {{ winWinClientPoc.role }}
              </div>
            </div>
          </div>
          <div v-if="responseDate" class="ml-auto text-sm text-gray-500 dark:text-black-400" v-tippy="'Responded Date'">
            {{ useDateFormatter().formatDateTime(responseDate) }}
          </div>
        </div>

        <FormResponse class="mt-3" v-show="responseDate" :form="form"
          :formResponseableId="winWinClientPoc.win_win_client_poc_id" formResponseableType="win_win_client_poc"
          @emitResponseDate="handleResponseDate" />
        <div v-if="!responseDate" class="text-gray-500 mt-3 dark:text-black-400">
          No response yet.

          <span v-if="reminderStatus == 'pending'" @click="sendReminder" class="text-primary cursor-pointer ml-3 dark:text-white">
            <Fa :icon="['fas', 'paper-plane']" class="mr-1" />
            Send Reminder
          </span>
          <span v-else-if="reminderStatus == 'sending'" class="ml-3 text-gray-500 dark:text-black-400">
            Sending...
          </span>
          <span v-else-if="reminderStatus == 'sent'" class="ml-3 text-success">
            Reminder Sent.
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// types
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc';
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// stores
import { formStore } from '@/stores/form/form'
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form';
import { userStore } from '@/stores/user';
import { winWinClientPocStore } from '@/stores/win_win/win_win_client_poc';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import FormResponse from '@/components/atomic-design/molecules/Form/FormResponse/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  winWinClientPoc: {
    type: Object as PropType<WinWinClientPoc>,
    required: true
  },
})

// states
const responseDate = ref()
const reminderStatus = ref('pending')

// computed
const tsdFeedbackForm = computed(() => tsdFeedbackFormStore().entries.find(i => i.tsd_feedback_form_id === props.winWinClientPoc.tsd_feedback_form_id))
const form = computed(() =>
  formStore().entries.find((i) => i.form_id === tsdFeedbackForm.value?.form_id)
)
const user = computed(() => userStore().entries.find(i => i.user_id === props.winWinClientPoc.user_id))

// functions
function handleResponseDate(response_date: string) {
  if (!responseDate.value) {
    responseDate.value = response_date
  }
}
function sendReminder() {
  reminderStatus.value = 'sending'
  winWinClientPocStore().sendReminder(props.winWinClientPoc.win_win_client_poc_id)
    .then(() => {
      reminderStatus.value = 'sent'
    })
}
</script>
