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
          <div class="bg-green-500 p-3 text-center">
            <h3>LIKE</h3>
            <p>Client: "Here are what I like about your work"</p>
          </div>
          <div class="bg-green-200 text-center p-3">
            <div v-html="excels?.value.replace(/[\n\r]/g, '<br/>')"></div>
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

      <div class="flex items-center space-x-2 mt-3">
        <h3 class="font-semibold text-lg">RECOMMENDATION:</h3>
        <p class="italic text-blue-500">{{ recommendation }}</p>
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

const tsdFeedbackForm = computed(() => tsdFeedbackFormStore().entries.find(i => i.tsd_feedback_id === props.winWinReport.tsd_feedback_id))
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

const excels = computed(() => {
  return formResponseStore()
    .entries
    .find((i) => {
      return i.form_field_id === formFieldStore()
        .entries.find((i) => i.label === 'Identify the top 3 areas in which the individual demonstrates exceptional proficiency and excels, showcasing their strongest attributes and skills.')?.form_field_id
    })
})

const improve = computed(() => {
  return formResponseStore()
    .entries
    .find((i) => i.form_field_id === formFieldStore()
      .entries.find((i) => i.label === 'Pinpoint the top 3 areas where the individual has the opportunity for growth and development in the coming months, highlighting key areas for improvement and potential focus areas.')?.form_field_id
    )
})

const recommendation = computed(() => {
  const form_response = formResponseStore()
    .entries
    .find((i) => i.form_field_id === formFieldStore()
      .entries.find((i) => i.label === "Please reach out to your Leadership Coach if you have any questions. \n\nNOTE: If you select \"Not Eligible to Proceed/ End of Contract (Poor)\" then kindly fil out the next portion of this form.")?.form_field_id
    )

  return formFieldStore()
    .entries
    .find((i) => i.form_field_id === form_response?.form_field_id)?.meta_data.options.find((i: any) => i.value === form_response?.value)?.label
})
</script>
