<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded dark:bg-black-700">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t dark:border-b-gray-600 dark:bg-black-700">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">{{ title }}</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" />
          </button>
        </div>
      </div>

      <div class="p-4">
        <div class="mb-3">
          <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
            Review Date
          </div>
          <DatePicker :form="localForm" field="start_date" isFormInput/>
        </div>
        <div class="mb-3">
          <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
            Period Start Date
          </div>
          <DatePicker :form="localForm" field="period_start_date" isFormInput/>
        </div>
        <div class="mb-3">
          <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
            Period End Date
          </div>
          <DatePicker :form="localForm" field="period_end_date" isFormInput/>
        </div>
      </div>

      <div class="border-t dark:border-t-gray-600">
        <div class="flex justify-end p-4">
          <button type="button" class="text-gray-500 text-center flex justify-center rounded-md shadow-sm px-3 py-2"
            @click="cancel">
            Cancel
          </button>
          <button :disabled="!isValid" type="button"
            class="text-white text-center flex justify-center rounded-md bg-blue-500 shadow-sm px-3 py-2"
            @click="submit">
            Submit
          </button>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
import { computed, ref, watch, type PropType } from 'vue';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import { addDays, format, parseISO } from 'date-fns';

const props = defineProps({
  tempId: {
    type: String,
    default: ''
  },
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  occurrence: {
    type: Object,
    default: () => ({}),
  },
  title: {
    type: String,
    default: 'Edit Occurrence'
  },
  isAutoFilled: {
    type: Boolean,
    default: true
  },
})

// emits
const emits = defineEmits(['submitted'])

// refs
const modal = ref<InstanceType<typeof Modal>>()
const localForm = ref(new Form({
  start_date: null,
  period_start_date: null,
  period_end_date: null
}))
const submitResolve = ref()
const submitReject = ref()

// computed
const isValid = computed(() => localForm.value.start_date && localForm.value.period_start_date && localForm.value.period_end_date)
const sortedOccurrences = computed(() => {
  return [...props.form.recurrences].sort((a: any, b: any) => {
    return new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
  })

})
const previousOccurrence = computed(() => {
  for (let i = 0; i < sortedOccurrences.value.length; i++) {
    if (sortedOccurrences.value[i].start_date < localForm.value.start_date && sortedOccurrences.value[i].temp_id !== props.tempId) {
      return sortedOccurrences.value[i]
    }
  }

  if (props.form.start_date && props.form.period_start_date && props.form.period_end_date) {
    return {
      start_date: props.form.start_date,
      period_start_date: props.form.period_start_date,
      period_end_date: props.form.period_end_date
    }
  }

  return
})

// functions
function show() {
  modal.value?.show()
  localForm.value.update(props.occurrence)

  return new Promise((resolve, reject) => {
    submitResolve.value = resolve
    submitReject.value = reject
  })
}
function submit() {
  submitResolve.value?.(localForm.value.data())
  localForm.value.reset()
  emits('submitted', localForm.value.data())
  hide()
}
function hide() {
  modal.value?.hide()
}
function cancel() {
  hide()
  submitReject.value?.()
}

defineExpose({
  show,
  hide
})

watch(() => localForm.value.start_date, () => {
  console.log(props.isAutoFilled, previousOccurrence.value)
  if (previousOccurrence.value && props.isAutoFilled) {
    localForm.value.period_start_date = format(addDays(parseISO(previousOccurrence.value.period_end_date), 1), 'yyyy-MM-dd')
    localForm.value.period_end_date = localForm.value.start_date
  }
})
</script>