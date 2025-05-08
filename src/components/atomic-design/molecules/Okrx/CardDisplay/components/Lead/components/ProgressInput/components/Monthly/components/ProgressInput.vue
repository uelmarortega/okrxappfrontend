<template>
  <input
    @blur="$emit('blur')"
    ref="input"
    class="w-full border-0 py-1 dark:bg-black-800 dark:text-white"
    @change="submit"
    v-model="formCurrentVal"
    type="text"
  />
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, watch, computed } from 'vue'
import { parseISO, format } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

// lib
import Form from '@/lib/Form'

// composables
import useStringMath from '@/composables/utils/useStringMath'
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'

const emits = defineEmits(['blur'])

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxEntries: {
    type: Array as PropType<OkrxEntry[]>,
    required: true
  },
  currentValue: {
    type: Number,
    required: true
  },
  currentWaypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  }
})

// state
const input = ref<HTMLElement>()
const abortController = ref<AbortController>()
const form = ref<Form>(
  new Form({
    okrx_id: null,
    value: null,
    date: null
  })
)
const formCurrentVal = ref<string>('')

// computed
const currentDate = computed(() => {
  const current_date = new Date()
  const start_date = parseISO(props.currentWaypoint.date)
  const end_date = parseISO(props.currentWaypoint.date_to || '')

  if (start_date.getTime() <= current_date.getTime()) {
    if (end_date.getTime() >= current_date.getTime()) {
      return current_date
    } else {
      return end_date
    }
  } else {
    return start_date
  }
})
const currentOkrxEntry = computed(() =>
  props.okrxEntries.find((entry) => entry.date === format(currentDate.value, 'yyyy-MM-dd'))
)

// methods
function submit() {
  if (abortController.value) {
    abortController.value.abort()
  }

  if (! formCurrentVal.value.trim().length) {
    formCurrentVal.value = "0"
  }
  
  if (setFormCurrentVal()) {
    form.value.okrx_id = props.okrx.okrx_id
    form.value.date = format(currentDate.value, 'yyyy-MM-dd')

    abortController.value = new AbortController
    okrxEntryStore().post(form.value, abortController.value)
    .catch(() => {
      formCurrentVal.value = props.currentValue.toString()
    })
    emits('blur')
  }
}
function setFormCurrentVal() {
  const converted_value = useStringMath().stringMath(formCurrentVal.value)
  if (typeof converted_value === 'number') {
    if (currentOkrxEntry.value) {
      form.value.value = (converted_value - (props.currentValue - currentOkrxEntry.value.value)).toFixed(2)
    } else {
      form.value.value = (converted_value - props.currentValue).toFixed(2)
    }
    return true
  }
  return false
}
function focus() {
  input.value?.focus()
}

watch(
  () => props.currentValue,
  () => {
    formCurrentVal.value = props.currentValue.toString()
  },
  { immediate: true }
)

defineExpose({
  focus
})
</script>
