<template>
  <div @click="navigate" class="cursor-pointer flex items-center font-semibold text-gray-600 dark:text-black-400">
    <div class="px-6 flex grow items-center">
      <div :class="isActive ? 'border-primary text-primary dark:border-white dark:text-white' : isDone ? 'bg-primary text-white' : ''"
        class="border rounded-full h-[30px] w-[30px] relative mr-3 dark:border-gray-600">
        <div class="absolute-center">
          <span v-if="!isDone">1</span>
          <span v-else>
            <Fa :icon="['fas', 'check']" />
          </span>
        </div>
      </div>
      <div :class="isActive || isDone ? 'text-primary dark:text-white' : ''">Introduction</div>
      <div class="ml-auto">
        <span> {{ formResponses.length }} of {{ retrospectiveUsers.length }} </span>
        <span class="text-gray-500"> answers </span>
      </div>
    </div>
    <div>
      <img src="@/assets/images/shapes/arrow-right.svg" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { Session } from '@/types/Session/Session'
import { sessionStore } from '@/stores/session/session'
import { formFieldStore } from '@/stores/form/form_field';
import { formResponseStore } from '@/stores/form/form_response';
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user';
import SessionStatus from '@/enum/modules/session/SessionStatus';
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective';
import { sessionAttendanceStore } from '@/stores/session/session_attendance';

const props = defineProps({
  index: {
    type: Number,
    required: true
  },
  currentStepIndex: {
    type: Number,
    required: true
  },
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// computed
const isActive = computed(() => props.index == props.currentStepIndex)
const isDone = computed(() => props.index < props.currentStepIndex)
const retrospectiveUsers = computed(() => retrospectiveUserStore().entries.filter(i => i.retrospective_id === props.retrospective.retrospective_id))
const formField = computed(() => formFieldStore().entries.find(entry => entry.form_id === props.retrospective.question_form_id))
const formResponses = computed(() => formResponseStore().entries.filter(entry =>
  entry.form_field_id === formField.value?.form_field_id
  && retrospectiveUsers.value.find(i => i.user_id === entry.user_id) != null
))

// methods
function navigate() {
  if (props.session.status === SessionStatus.InProgress && !sessionAttendanceStore().authSessionAttendance?.meta?.is_in_control_view) {
    if (useRetrospective().checkIfAuthCanStartSession(props.retrospective.retrospective_id)) {
      sessionStore().setMeta({
        current_page: 'retrospective.introduction'
      })
    }
  } else {
    sessionStore().setMeta({
      current_page: 'retrospective.introduction'
    })
  }
}
</script>
