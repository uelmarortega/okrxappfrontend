<template>
  <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md dark:border-gray-600">
    <div class="text-gray-700 px-3 py-1 w-full text-[.875rem] leading-normal border-r border-gray-300 dark:border-r-gray-600">
      <div class="flex items-center justify-between dark:text-black-400">
        {{ tsdFeedBackForm.form?.title }}
        <div id="self_evaluation_member" v-if="!canAddAssignees"
          v-tippy="{ content: selfAssignUser?.profile?.full_name, placement: 'top' }">
          <UserAvatar :size="32" v-if="selfAssignUser" :user="selfAssignUser" />
        </div>
        <div v-else-if="canAddAssignees">
          <UserList :user-list="teamFeedbackUsers" @remove="handRemoveFeedbackUsers"
            @add-user="selectTeamFeedbackUsers?.show()" />
        </div>
      </div>
    </div>
    <div class="px-4">
      <Fa :icon="['fal', 'eye']" size="lg" />
    </div>
  </div>

  <SelectParticipants ref="selectTeamFeedbackUsers" 
    @exclude-user-ids="tsdFeedbackUsers.map((ff: any) => ff.assignee)"
    @submit="handAddFeedbackUsers"
  />
</template>

<script setup lang="ts">
//components
import UserList from '../../General/components/UserList.vue'
import SelectParticipants from '../components/SelectParticipants.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

//utils
import { computed, ref, type PropType } from 'vue'

//types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'
import type { User } from '@/types/User/User'

const props = defineProps({
  tsdFeedBackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  },
  tsdFeedbackUsers: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['addFeedbackUsers', 'removeFeedbackUser'])

const selectTeamFeedbackUsers = ref<typeof SelectParticipants | null>(null)

const canAddAssignees = computed(() => {
  return props.tsdFeedBackForm.is_auto_assign_member === false
})

const selfAssignUser = computed(() => {
  let member = props.tsdFeedbackUsers.find(
    (ff: { is_auto_assign_member: boolean }) => ff.is_auto_assign_member === true
  )

  return member ? member.user : null
})

const teamFeedbackUsers = computed(() => {
  let feedback_users = props.tsdFeedbackUsers.find(
    (ff: { tsd_feedback_form_id: number }) => ff.tsd_feedback_form_id == props.tsdFeedBackForm.tsd_feedback_form_id
  )

  return feedback_users ? feedback_users.users : []
})

function handAddFeedbackUsers(users: User[]) {
  emit('addFeedbackUsers', {tsd_feedback_form_id: props.tsdFeedBackForm.tsd_feedback_form_id, users: users})
}

function handRemoveFeedbackUsers(user: User) {
  emit('removeFeedbackUser', {tsd_feedback_form_id: props.tsdFeedBackForm.tsd_feedback_form_id, user: user})
}
</script>