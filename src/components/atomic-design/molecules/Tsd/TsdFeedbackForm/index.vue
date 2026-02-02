<template>
  <div v-if="responseDate || !readonly" class="border rounded bg-white shadow-sm dark:bg-black-600 dark:border-gray-600">
    <div class="flex items-center">
      <div class="p-4">
        <Fa :icon="['fad', 'messages']" class="dark:text-white" />
      </div>
      <div class="dark:text-white">
        {{ title || form?.title }}

        <div class="text-sm text-gray-500 dark:text-black-400">
          <span v-if="responseDate"> {{ responseDate }} </span>
          <span v-else class="text-gray-500"> -- </span>
        </div>
      </div>
      <div class="ml-auto px-3">
        <UserDetails v-if="user" :user="user" />
        <ClientPocDetails v-else-if="winWinClientPoc" :winWinClientPoc="winWinClientPoc" />
      </div>
      <div class="px-3">
        <button @click="isExpanded = !isExpanded" class="p-3 dark:text-black-400">
          <Fa :icon="['fal', 'chevron-up']" v-if="isExpanded" />
          <Fa :icon="['fal', 'chevron-down']" v-else />
        </button>
      </div>
    </div>

    <div v-if="isExpanded && form" class="p-3 border-t dark:border-t-gray-600 dark:!text-black-400">
      <Form
        ref="vForm"
        @submitted="handleSubmitted"
        v-if="isEditingResponse"
        :readonly="readonly"
        :form="form"
        :userId="userId"
        :winWinClientPoc="winWinClientPoc"
      />
      <div v-else>
        <Fa class="text-success mr-3" :icon="['fal', 'circle-check']" /> Your response has been
        submitted.
        <span @click="isEditingResponse = true" class="cursor-pointer text-primary dark:text-white"
          >Edit Response</span
        >
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref, onBeforeMount } from 'vue'

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { formStore } from '@/stores/form/form'
import { formResponseStore } from '@/stores/form/form_response'
import { userStore } from '@/stores/user'
import { formFieldStore } from '@/stores/form/form_field'

// common components
import UserDetails from '@/components/atomic-design/molecules/Tsd/UserDetails.vue'
import ClientPocDetails from '@/components/atomic-design/molecules/Tsd/ClientPocDetails.vue'

// relative components
import Form from './components/Form/index.vue'

const props = defineProps({
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  },
  userId: {
    type: Number,
  },
  winWinClientPoc: {
    type: Object as PropType<WinWinClientPoc>,
  },
  readonly: {
    type: Boolean
  },
  title: {
    type: String
  },
})

// states
const isExpanded = ref(true)
const isEditingResponse = ref(true)
const vForm = ref<InstanceType<typeof Form>>()

// computed
const form = computed(() =>
  formStore().entries.find((i) => i.form_id === props.tsdFeedbackForm.form_id)
)
const user = computed(() => userStore().entries.find((i) => {
  if (props.winWinClientPoc) {
    return i.user_id === props.winWinClientPoc.user_id
  } else {
    return i.user_id === props.userId
  }
}))
const formFields = computed(() =>
  formFieldStore()
    .entries.filter((i) => i.form_id === form.value?.form_id)
    .sort((a, b) => a.order - b.order)
)
const formResponses = computed(() =>
  formResponseStore().entries.filter(
    (i) => {
        let match = formFields.value.map((j) => j.form_field_id).includes(i.form_field_id)

        if (match) {
          if (!props.winWinClientPoc) {
            return i.user_id === props.userId
          } else {
            return i.form_responseable_id == props.winWinClientPoc?.win_win_client_poc_id && i.form_responseable_type == 'win_win_client_poc'
          }
        }
        return false
      }
  )
)
const responseDate = computed(() => {
  if (formResponses.value.length > 0) {
    return useDateFormatter().formatDateTime(formResponses.value[0].created_at)
  }
  return null
})

function handleSubmitted() {
  isEditingResponse.value = false

  if (vForm.value) {
    vForm.value.$el.closest('.ps').scrollTop = 0
  }
}

onBeforeMount(() => {
  if (formResponses.value.length > 0 && !props.readonly) {
    isEditingResponse.value = false
  }

  if (props.readonly) {
    isExpanded.value = false
  }
})

defineExpose({
  checkIfUnsaved() {
    return vForm.value?.isModified
  }
})
</script>
