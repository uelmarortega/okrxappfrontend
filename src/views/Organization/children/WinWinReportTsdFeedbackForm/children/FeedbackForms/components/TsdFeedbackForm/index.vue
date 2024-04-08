<template>
  <div v-if="responseDate || !readonly" class="border rounded bg-white shadow-sm">
    <div class="flex items-center">
      <div class="p-4">
        <Fa :icon="['fad', 'messages']" />
      </div>
      <div>
        {{ form?.title }}

        <div class="text-sm text-gray-500">
          <span v-if="responseDate"> {{ responseDate }} </span>
          <span v-else class="text-gray-500"> -- </span>
        </div>
      </div>
      <div class="ml-auto px-3" v-if="user">
        <UserDetails :user="user" />
      </div>
      <div class="px-3">
        <button @click="isExpanded = !isExpanded" class="p-3">
          <Fa :icon="['fal', 'chevron-up']" v-if="isExpanded" />
          <Fa :icon="['fal', 'chevron-down']" v-else />
        </button>
      </div>
    </div>

    <div v-if="isExpanded && form" class="p-3 border-t">
      <Form
        ref="vForm"
        @submitted="isEditingResponse = false"
        v-if="isEditingResponse"
        :readonly="readonly"
        :form="form"
        :userId="userId"
      />
      <div v-else>
        <Fa class="text-success mr-3" :icon="['fal', 'circle-check']" /> Your response has been
        submitted.
        <span @click="isEditingResponse = true" class="cursor-pointer text-primary"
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

// stores
import { formStore } from '@/stores/form/form'
import { userStore } from '@/stores/user'

// relative components
import UserDetails from './components/UserDetails.vue'
import Form from './components/Form/index.vue'
import { formResponseStore } from '@/stores/form/form_response'
import { formFieldStore } from '@/stores/form/form_field'
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

const props = defineProps({
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  },
  userId: {
    type: Number,
    required: true
  },
  readonly: {
    type: Boolean
  }
})

// states
const isExpanded = ref(true)
const isEditingResponse = ref(true)
const vForm = ref<InstanceType<typeof Form>>()

// computed
const form = computed(() =>
  formStore().entries.find((i) => i.form_id === props.tsdFeedbackForm.form_id)
)
const user = computed(() => userStore().entries.find((i) => i.user_id === props.userId))
const formFields = computed(() =>
  formFieldStore()
    .entries.filter((i) => i.form_id === form.value?.form_id)
    .sort((a, b) => a.order - b.order)
)
const formResponses = computed(() =>
  formResponseStore().entries.filter(
    (i) =>
      i.user_id === props.userId &&
      formFields.value.map((j) => j.form_field_id).includes(i.form_field_id)
  )
)
const responseDate = computed(() => {
  if (formResponses.value.length > 0) {
    return useDateFormatter().formatDateTime(formResponses.value[0].created_at)
  }
  return null
})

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
