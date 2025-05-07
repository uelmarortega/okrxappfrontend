<template>
  <div class="w-full h-full bg-white rounded border flex flex-col macro" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3">
      <div class="font-semibold text-lg">Feedback</div>
    </div>

    <div class="p-3 flex flex-col gap-3">
      <div v-for="form_field in form_fields" :key="form_field.form_field.form_field_id" class="border rounded p-3">
        <h3 class="mb-2 text-[16px] font-semibold">{{ form_field.form_field.label }}</h3>
        <div v-for="form_response in form_field.form_response" :key="form_response.form_field_id"
          class="flex items-center justify-between">
          <p>{{ form_response.label }}</p>
          <p :class="{
            'text-green-500': form_response.response === 'EXCELLENT',
            'text-green-400': form_response.response === 'GOOD',
            'text-orange-400': form_response.response === 'AVERAGE',
            'text-red-400': form_response.response === 'BELOW AVERAGE',
            'text-red-500': form_response.response === 'POOR'
          }">{{ form_response.response }}</p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <div class="border p-3 basis-full">
          <div class="bg-green-500 p-3 text-white text-center">
            <h3>LIKE</h3>
            <p>Client: "Here are what I like about your work"</p>
          </div>
          <div class="bg-green-200 text-center p-3">
            <div v-html="like?.value.replace(/[\n\r]/g, '<br/>')"></div>
          </div>
        </div>
        <div class="border p-3 basis-full">
          <div class="bg-green-500 text-white p-3 text-center">
            <h3>IMPROVE</h3>
            <p>Client: "Here are the opportunities for improvement"</p>
          </div>
          <div class="bg-green-200 text-center p-3">
            <div v-html="improve?.value.replace(/[\n\r]/g, '<br/>')"></div>
          </div>
        </div>
      </div>

      <div class="flex items-center space-x-2 mt-5">
        <h3 class="font-semibold text-lg">RECOMMENDATION:</h3>
        <p class="italic text-blue-500">{{ recommendation }}</p>
      </div>

      <div class="border p-2 mt-5">
        <h3 class="font-semibold text-lg italic capitalize text-blue-500">Remarks</h3>
        <p class="text-center text-lg font-semibold mt-3">
          {{ remarks?.value.replace(/[\n\r]/g, '<br />') }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// stores
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form';
import { formStore } from '@/stores/form/form';
import { formFieldStore } from '@/stores/form/form_field';
import { formResponseStore } from '@/stores/form/form_response';

// enum
import FormFieldType from '@/enum/modules/form/FormFieldType';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean,
    required: true
  }
})

const tsdFeedbackForm = computed(() => tsdFeedbackFormStore().entries.find(i => i.tsd_feedback_id === props.winWinReport.tsd_feedback_id && i.is_auto_assign_client))
const form = computed(() => formStore().entries.find(i => i.form_id === tsdFeedbackForm.value?.form_id))
const form_fields = computed(() =>
  formFieldStore()
    .entries
    .filter((i) => {
      return i.form_id === form.value?.form_id &&
        i.type === FormFieldType.Section &&
        (i.label === 'DEPENDABILITY AT WORK' || i.label === 'QUALITY OF WORK' || i.label === 'EFFICIENCY' || i.label === 'COMMUNICATION' || i.label === 'CULTURE FIT')
    })
    .sort((a: any, b: any) => a.order - b.order)
    .map((form_field) => {
      return {
        form_field,
        form_response: formFieldStore()
          .entries
          .filter((i) => i.parent_id === form_field.form_field_id)
          .sort((a: any, b: any) => a.order - b.order)
          .map((i) => {
            return {
              form_field_id: i.form_field_id,
              label: i.label,
              response: i.meta_data.options.find((options: any) => options.value == formResponseStore().entries.find((fr) => fr.form_field_id === i.form_field_id)?.value)?.label
            }
          })
      }
    })
)

const like = computed(() => {
  return formResponseStore()
    .entries
    .find((i) => {
      return i.form_field_id === formFieldStore()
        .entries
        .find((i) => i.form_id === form.value?.form_id &&
          i.type === 'textarea' &&
          i.label.includes('like'))?.form_field_id
    })
})

const improve = computed(() => {
  return formResponseStore()
    .entries
    .find((i) => i.form_field_id === formFieldStore()
      .entries
      .find((i) => i.form_id === form.value?.form_id &&
        i.type === 'textarea' &&
        i.label.includes('improvement'))?.form_field_id
    )
})

const recommendation = computed(() => {
  const form_field = formFieldStore()
    .entries
    .find((i) => i.form_id === form.value?.form_id &&
      i.label.includes('Performance'))

  return form_field?.meta_data.options.find((options: any) => options.value == formResponseStore().entries.find((fr) => fr.form_field_id === form_field?.form_field_id)?.value)?.label
})

const remarks = computed(() => {
  return formResponseStore()
    .entries
    .find((i) => i.form_field_id === formFieldStore()
      .entries
      .find((i) => i.form_id === form.value?.form_id &&
        i.type === 'textarea' &&
        i.label.includes('additional comments'))?.form_field_id
    )
})

</script>
