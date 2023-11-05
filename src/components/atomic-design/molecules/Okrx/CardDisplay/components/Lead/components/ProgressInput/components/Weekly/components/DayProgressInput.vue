<template>
  <div class="relative z-[1]">
    <input
      @change="submit"
      v-model="form.value"
      type="text"
      :class="isToday ? 'border-primary ' : ''"
      class="p-0 text-sm w-full text-center border border-gray-300 border-b-0 leading-none"
    />
    <div class="absolute text-center top-full w-full text-[10px] text-gray-600">
      {{ dayAcronym }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch, onMounted } from 'vue'
import { isSameDay, parseISO } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// store
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'
import Form from '@/lib/Form'
import useStringMath from '@/composables/utils/useStringMath'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  dailyTarget: {
    type: Object,
    required: true
  },
  okrxEntries: {
    type: Object as PropType<OkrxEntry[]>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    okrx_id: null,
    date: null,
    value: null
  })
)

// computed
const okrxEntry = computed(() =>
  props.okrxEntries.find(
    (entry: OkrxEntry) =>
      entry.okrx_id === props.okrx.okrx_id && entry.date === props.dailyTarget.date
  )
)
const dayAcronym = computed(() => props.dailyTarget.day.substring(0, 1))
const isToday = computed(() => isSameDay(new Date(), parseISO(props.dailyTarget.date)))

// functions
function submit() {
  if (form.value.value) {
    form.value.value = useStringMath().stringMath(form.value.value)

    okrxEntryStore().post(form.value)
  } else if (okrxEntry.value) {
    okrxEntryStore().delete(okrxEntry.value.okrx_entry_id)
  }
}

onMounted(() => {
  form.value.okrx_id = props.okrx.okrx_id
  form.value.date = props.dailyTarget.date
  form.value.value = props.dailyTarget.value
})

// watch
watch(
  okrxEntry,
  (entry: OkrxEntry | undefined) => {
    if (entry) {
      form.value.okrx_id = entry.okrx_id
      form.value.date = entry.date
      form.value.value = entry.value
    } else {
      form.value.okrx_id = props.okrx.okrx_id
      form.value.date = props.dailyTarget.date
      form.value.value = null
    }
  },
  { immediate: true }
)
</script>
