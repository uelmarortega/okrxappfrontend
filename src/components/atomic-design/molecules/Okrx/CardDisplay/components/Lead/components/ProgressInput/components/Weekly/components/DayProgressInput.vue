<template>
  <div class="relative z-[1]">
    <input
      :disabled="isDisabled"
      @change="submit"
      v-model="form.value"
      type="text"
      :class="isToday ? 'border-primary ' : ''"
      class="p-0 text-sm w-full text-center border border-gray-300 border-b-0 leading-none disabled:bg-gray-100 dark:border-gray-600 dark:text-white dark:bg-black-800/50"
    />
    <div class="absolute text-center top-full w-full text-[10px] text-gray-600 dark:text-black-400">
      {{ dayAcronym }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue'
import { isSameDay, parseISO } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// store
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'
import Form from '@/lib/Form'
import useStringMath from '@/composables/utils/useStringMath'
import { okrxIntegrationStore } from '@/stores/okrx/okrx_integration'

// enum
import Status from '@/enum/modules/okrx/Status'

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


const isDisabled = computed(() => {
  return props.okrx.status === Status.Retired || okrxIntegrationStore().isAlreadyIntegrated(props.okrx.okrx_id)
})

// methods
function submit() {
  if (form.value.value) {
    form.value.value = useStringMath().stringMath(form.value.value)

    okrxEntryStore().post(form.value)
    .catch(() => {
      form.value.value = okrxEntry.value?.value
    })
  } else if (okrxEntry.value) {
    okrxEntryStore().delete(okrxEntry.value.okrx_entry_id)
  }
}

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
  { immediate: true, deep: true }
)
</script>
