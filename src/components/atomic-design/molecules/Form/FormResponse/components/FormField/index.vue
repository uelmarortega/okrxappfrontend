<template>
  <div v-if="vFormField">
    <div class="flex items-center justify-between">
      <div>
        <label class="block mb-2 dark:text-black-400" for="">
          {{ vFormField.label }}
        </label>
      </div>
      <div class="mr-2">
        <button type="button" v-if="canHideResponse" @click="toggleHideResponse">
          <Fa :icon="vFormField.is_hidden ? ['fal', 'eye-slash'] : ['fal', 'eye']"
            class="w-5 h-5 outline-none focus:outline-none"
            v-tippy="{ content: vFormField.is_hidden ? 'Show response' : 'Hide response' }" />
        </button>
      </div>
    </div>
    <div v-if="formResponse">
      <div v-if="canViewReponse">
        <SingleInput readonly :form="form" v-if="vFormField.type == 'single-input'" :field="vFormField" />
        <Textarea readonly :form="form" v-else-if="vFormField.type == 'textarea'" :field="vFormField" />
        <YesNo readonly :form="form" v-else-if="vFormField.type == 'yes-no'" :field="vFormField" />
        <Numeric readonly :form="form" v-else-if="vFormField.type == 'numeric'" :field="vFormField" />
        <Likert readonly :form="form" v-else-if="vFormField.type == 'likert'" :field="vFormField" />
        <Semantic readonly :form="form" v-else-if="vFormField.type == 'semantic'" :field="vFormField" />
      </div>
      <div v-else class="p-3 text-gray-500 bg-gray-100 rounded dark:text-black-400">Response is hidden.</div>
    </div>
    <div v-else class="p-3 text-gray-500 bg-gray-100 rounded dark:text-black-400">No Response.</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'

// types
import type { FormField as FormFieldType } from '@/types/Form/FormField'
import type { FormResponse as FormResponseType } from '@/types/Form/FormResponse'

// relative components
import SingleInput from './components/SingleInput.vue'
import Textarea from './components/Textarea.vue'
import YesNo from './components/YesNo.vue'
import Numeric from './components/Numeric.vue'
import Likert from './components/Likert.vue'
import Semantic from './components/Semantic.vue'

// stores
import { formStore } from '@/stores/form/form'
import { formFieldStore } from '@/stores/form/form_field'
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'
import { authStore } from '@/stores/auth'

const props = defineProps({
  formField: {
    type: Object,
    required: true
  }
})

// states
const form = ref<Form>(
  new Form({
    value: null
  })
)

// computed
const vFormField = computed<FormFieldType>(() => props.formField.form_field)
const formResponse = computed<FormResponseType>(() => props.formField.form_response)
const forms = computed(() => formStore().entries.find((i) => i.form_id === vFormField.value.form_id))
const tsdFeedbackForm = computed(() => tsdFeedbackFormStore().entries.find((i) => i.form_id === forms.value?.form_id))
const winWinReport = computed(() => winWinReportStore().entries.find((i) => i.tsd_feedback_id === tsdFeedbackForm.value?.tsd_feedback_id))
const isMember = computed(() => winWinReport.value?.user_id === authStore().user?.user_id)

const canHideResponse = computed(() => forms.value?.title.includes('Team Feedback') && winWinReport.value?.facilitator_id === authStore().user?.user_id)

const canViewReponse = computed(() => {
  if (!isMember.value) {
    return true
  }

  return !vFormField.value.is_hidden
})

function toggleHideResponse() {
  let form = new Form({
    is_hidden: !vFormField.value.is_hidden
  })

  formFieldStore().patch(vFormField.value.form_field_id, form, null, true)
}

watch(
  () => props.formField,
  () => {
    form.value = new Form({
      value: formResponse.value?.value
    })
  },
  { immediate: true }
)
</script>
