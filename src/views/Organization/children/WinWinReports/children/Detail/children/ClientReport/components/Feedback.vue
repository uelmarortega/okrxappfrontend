<template>
  <div class="w-full h-full bg-white rounded border flex flex-col macro dark:bg-black-700 dark:border-gray-600"
    :class="{ 'absolute': !isExport }">
    <div class="border-b p-3 dark:border-gray-600">
      <div class="font-semibold text-lg dark:text-white">Feedback</div>
    </div>

    <div class="p-3 flex flex-col gap-3">
      <div v-for="form_field in form_fields" :key="form_field.form_field.form_field_id"
        class="border rounded p-3 dark:border-gray-600">
        <h3 class="mb-2 text-[16px] font-semibold dark:text-white">{{ form_field.form_field.label }}</h3>
        <div v-for="form_response in form_field.form_response" :key="form_response.form_field_id"
          class="flex items-center justify-between">
          <p class="dark:text-black-400 basis-2/3">{{ form_response.label }}</p>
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
        <div class="border p-3 basis-full dark:border-gray-600">
          <div class="bg-green-500 p-3 text-white text-center">
            <h3>LIKE</h3>
            <p class="page-break-after-always">Client: "Here are what I like about your work"</p>
          </div>
          <div class="bg-green-200 text-center p-3">
            <div class="prose prose-sm prose-p:m-0 prose-li:m-0" v-html="like?.value.replace(/[\n\r]/g, '<br/>')"></div>
          </div>
        </div>
        <div class="border p-3 basis-full dark:border-gray-600">
          <div class="bg-green-500 text-white p-3 text-center">
            <h3>IMPROVE</h3>
            <p class="page-break-after-always">Client: "Here are the opportunities for improvement"</p>
          </div>
          <div class="bg-green-200 text-center p-3">
            <div class="prose prose-sm prose-p:m-0 prose-li:m-0" v-html="improve?.value.replace(/[\n\r]/g, '<br/>')"></div>
          </div>
        </div>
      </div>

      <div class="flex justify-between mt-5">
        <div class="flex items-center gap-1">
          <h3 class="font-semibold text-lg dark:text-white">RECOMMENDATION:</h3>
          <p class="italic text-blue-500 dark:text-white">{{ recommendation }}</p>
        </div>
        <div class="flex items-center gap-1">
          <h3 class="font-semibold text-lg dark:text-white">NEXT COACHING SESSION:</h3>
          <p class="italic text-lg dark:text-white">{{ nextWinWin }}</p>
        </div>
      </div>

      <div class="border p-2 mt-5 dark:border-gray-600">
        <h3 class="font-semibold text-lg italic capitalize text-blue-500 dark:text-white">Remarks</h3>
        <div class="text-center text-lg font-semibold mt-3 dark:text-white prose prose-sm prose-p:m-0"
          v-html="remarks?.value.replace(/[\n\r]/g, '<br />')"></div>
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
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { scheduleStore } from '@/stores/schedule/schedule';
import { format } from 'date-fns';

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
  let like_section = formFieldStore()
    .entries
    .find((field) => field.label.includes('LIKE'));

  let like_textarea = formFieldStore()
    .entries
    .find((field) => field.parent_id === like_section?.form_field_id)

  return formResponseStore()
    .entries
    .find((response) => {
      return response.form_field_id === like_textarea?.form_field_id
    })
})

const improve = computed(() => {
  let improve_section = formFieldStore()
    .entries
    .find((field) => field.label.includes('IMPROVE'));

  let improve_textarea = formFieldStore()
    .entries
    .find((field) => field.parent_id === improve_section?.form_field_id)

  return formResponseStore()
    .entries
    .find((response) => response.form_field_id === improve_textarea?.form_field_id)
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

const nextWinWin = computed(() => {
  const nextWinWin = winWinReportStore().entries.find((i) => i.parent_id === props.winWinReport.win_win_report_id)

  const schedule = scheduleStore().entries.find((i) => i.scheduleable_id === nextWinWin?.win_win_report_id && i.scheduleable_type === 'win_win_report')

  return schedule ? format(new Date(schedule.start_date), 'MMMM d, yyyy') : 'N/A'
})
</script>

<style lang="scss" scoped>
.page-break-after-always {
  page-break-after: always;
}
</style>
