<template>
  <div class="relative">
    <input @change="submit" v-model="form.value" type="text" :class="toleranceClasses" class="p-0 text-sm w-full text-center border border-gray-300 border-b-0 leading-none">
    <div class="absolute text-center top-full w-full text-[10px] text-gray-600">
      {{ dayAcronym }} / {{ targetStr }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue';
import { parseISO } from 'date-fns';

// composables
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType';
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance';

// types
import type { DailyTarget } from '@/types/Okrx/DailyTarget';
import type { Okrx } from '@/types/Okrx/Okrx';
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry';

// store
import { okrxEntryStore } from '@/stores/okrx/okrx_entry';
import Form from '@/lib/Form';
import useStringMath from '@/composables/utils/useStringMath';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  dailyTarget: {
    type: Object as PropType<DailyTarget>,
    required: true
  },
  okrxEntries: {
    type: Object as PropType<OkrxEntry[]>,
    required: true
  },
})

// state
const form = ref<Form>(new Form({
  okrx_id: props.okrx.okrx_id,
  date: props.dailyTarget.date,
  value: props.dailyTarget.value
}))

// computed
const okrxEntry = computed(() => props.okrxEntries.find((entry: OkrxEntry) => entry.okrx_id === props.okrx.okrx_id && entry.date === props.dailyTarget.date))
const dayAcronym = computed(() => props.dailyTarget.day.substring(0, 1))
const targetStr = computed(() => useOkrxMeasurementType().getValueWithMeasurementTypeStr(props.okrx.measurement_type, props.dailyTarget.value))
const toleranceClasses = computed(() => {
  const tolerance = useOkrxTolerance().getDailyFrequencyTolerance(props.okrx, form.value.value, props.dailyTarget.value)

  if (parseISO(props.dailyTarget.date) > new Date()) {
    return 'text-gray-400'
  } else {
    return useOkrxTolerance().getToleranceClasses(props.okrx, tolerance) + ' text-white'
  }
})

// functions
function submit() {
  if (form.value.value) {
    form.value.value = useStringMath().stringMath(form.value.value)
    console.log(form.value.value)

    okrxEntryStore().post(form.value)
  } else if(okrxEntry.value) {
    okrxEntryStore().delete(okrxEntry.value.okrx_entry_id)
  }
}

// watch
watch(okrxEntry, (entry: OkrxEntry | undefined) => {
  if (entry) {
    form.value.okrx_id = entry.okrx_id
    form.value.date = entry.date
    form.value.value = entry.value
  } else {
    form.value.okrx_id = props.okrx.okrx_id
    form.value.date = props.dailyTarget.date
    form.value.value = null
  }
}, { immediate: true })
</script>