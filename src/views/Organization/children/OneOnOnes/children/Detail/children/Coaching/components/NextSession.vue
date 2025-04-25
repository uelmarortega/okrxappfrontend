<template>
  <div>
    <div class="mb-2">
      <div class="text-lg font-semibold dark:text-white">Next Coaching Session</div>
    </div>
    <Switch @change="handleChange"
     v-model="form.set_next_schedule" 
     :disabled="isAcknowledged">
      Set Schedule</Switch>

    <div class="flex mt-2 align-items-center" v-if="form.set_next_schedule">
      <!-- <FormInput inputClass="text-md !h-[37.9px]" :form="form" field="next_schedule_date" type="date" :min="minDate"
        @change="handleChange" class="mr-2" :disabled="isAcknowledged" /> -->
      <DatePicker id="coaching_period_start_date" class="mr-2" inputClass="!h-[37.9px]" :min-date="minDate" :form="form" :disabled="isAcknowledged" field="next_schedule_date" :format="'MM/dd/yyyy'" 
        :placeholder="'mm/dd/yyyy'" :handleChange="handleChange" isFormInput />
      <div>
        <Select @update:model-value="handleChange" :disabled="form.busy || isAcknowledged" v-model="form.next_schedule_time"
          :options="meetingTimes" size="md" class="text-black" />
      </div>
      <div class="text-sm text-danger ml-2 mt-[0.6rem]">
        {{ nextSessionDateErrorMessage }}
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, watch } from 'vue'
import { startOfDay, endOfDay, format, addMinutes } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// store
import { timerStore } from '@/stores/timer';

// common components
import Switch from '@/components/atomic-design/atoms/Switch.vue';
import Select from '@/components/atomic-design/atoms/Select.vue'
// import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  session: {
    type: Object
  },
  isAcknowledged:{
    type: Boolean,
    required: true
  }
})
const nextSessionDateErrorMessage = ref()
const emits = defineEmits(['storeSession', 'updateSession'])

const minDate = computed(() => format(timerStore().date, 'yyyy-MM-dd'))

const meetingTimes = computed(() => {
  let start_of_day = startOfDay(new Date)
  let end_of_day = endOfDay(new Date)
  let meeting_times = []

  while (start_of_day.getTime() <= end_of_day.getTime()) {
    meeting_times.push({
      date: start_of_day,
      value: format(start_of_day, 'HH:mm'),
      label: format(start_of_day, 'hh:mm bbb')
    })
    start_of_day = addMinutes(start_of_day, 5)
  }

  return meeting_times
})


function handleChange() {
  if (!props.session) {
    emits('storeSession')
  } else {
    setTimeout(() => {
      if (!props.form.set_next_schedule) {
        props.form.next_schedule_date = null
        props.form.next_schedule_time = null
      }
      emits('updateSession')
    }, 100)
  }
}

watch(
  () => [props.form.next_schedule_date, props.form.set_next_schedule],
  () => {
    if (props.form.set_next_schedule && !props.form.next_schedule_time && !props.form.next_schedule_date) {
      nextSessionDateErrorMessage.value = 'Please select date and time'
      props.form.next_schedule_time = '00:00'
    } else {
      nextSessionDateErrorMessage.value = null
    }
  },
  { deep: true }
)

</script>