<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">Schedule</h6>
    <div class="text-gray-600 font-normal mb-6">
      Date, time and frequency that the 1on1 is happening
    </div>
    <div v-if="isAddingSchedule" class="space-y-4 rounded p-3 border">
      <div class="space-y-2 w-1/3">
        <label for="start_date" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Start Date
        </label>
        <DatePicker id="start_date" :form="form" field="start_date" :min-date="new Date()" />
      </div>
      <div class="space-y-2">
        <label for="frequency" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Frequency
        </label>
        <Frequency id="frequency" :form="form" />
      </div>

      <div class="space-y-2">
        <label for="time_slot" class="text-[.875rem] leading-normal text-gray-600 font-normal">Time Slot</label>
        <div id="time_slot" class="w-7/12">
          <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
        </div>
      </div>

      <div class="flex">
        <div class="ml-auto flex items-center">
          <p @click="isAddingSchedule = false" class="cursor-pointer text-gray-500 mb-0 ml-auto mr-3">Cancel</p>
          <Button type="button" class="!text-base !px-2 !py-1 !rounded" @click="submit"
            :disabled="form.busy">
            <Spinner color="purple" class="inline-block mr-2" v-if="form.busy" />
            Save
          </Button>
        </div>
      </div>
    </div>
    <div class="space-y-4 bg-gray-100 p-4 rounded" v-else>
      <div>
        <p class="text-base text-gray-500 font-normal">
          This 1:1 Meeting does not have a schedule.
        </p>
        <Button @click="isAddingSchedule = true" class="mt-4" type="button" variant="primary">
          <Fa :icon="['fal', 'calendar']" class="mr-3"/>
          Reschedule
        </Button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue'
import { format } from 'date-fns';

import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

// stores
import { scheduleStore } from '@/stores/schedule/schedule'

// custom types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// common components
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import Model from '@/enum/modules/Model';
import ScheduleFrequency from '@/enum/modules/schedule/ScheduleFrequency';
import useDays from '@/composables/utils/Schedule/useDays';


const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

// state
const isAddingSchedule = ref(false)
const form = ref<Form>(new Form({
  title: null,
  scheduleable_id: null,
  scheduleable_type: null,
  start_date: format(scheduleStore().currentDate, 'yyyy-MM-dd'),
  start_time: start_time,
  end_time: end_time,

  is_recurring: true,
  frequency: ScheduleFrequency.Week,
  frequency_number: 2,
  frequency_days: [useDays().getCurrentDay(format(scheduleStore().currentDate, 'yyyy-MM-dd'))],
}))

// functions
function submit() {
  form.value.title = props.oneOnOne.name
  form.value.scheduleable_id = props.oneOnOne.one_on_one_id
  form.value.scheduleable_type = Model.OneOnOne
  scheduleStore().post(form.value)
}
</script>