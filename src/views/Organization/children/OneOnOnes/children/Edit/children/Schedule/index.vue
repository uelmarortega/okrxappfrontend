<template>
  <div>
    <div v-if="schedule" class="space-y-4">
      <h6 class="font-normal text-gray-900 dark:text-white">Schedule</h6>
      <div class="text-gray-600 font-normal dark:text-black-400">
        Date, time and frequency that the 1on1 is happening
      </div>
      <div class="space-y-2">
        <div class="flex items-start space-x-2" id="date_time">
          <div class="">
            <DatePicker
              @dayClick="updateSchedule"
              :form="form"
              field="start_date"
              :expanded="false"
              :min-date="new Date()"
            />
          </div>
          <div class="">
            <TimeSelect @change="updateSchedule" v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
          </div>
        </div>
      </div>
      <div class="space-y-2">
        <label for="frequency" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Frequency
        </label>
        <div>
          <Frequency @change="updateSchedule" :form="form" />
        </div>
        <div v-if="schedule && !form.is_recurring" class="space-y-2 w-1/3">
          <label for="start_date" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
            Start Date
          </label>
          <DatePicker id="start_date" @dayClick="updateSchedule" :form="form" field="start_date" :min-date="new Date()" />
        </div>
        <IntegrationModal :scheduleId="schedule.schedule_id"/>
      </div>
    </div>
    <CreateSchedule v-else-if="oneOnOne" :oneOnOne="oneOnOne" />
  </div>
</template>

<script setup lang="ts">
//utils
import { computed, watch, type PropType } from 'vue'
import { useRoute } from 'vue-router'

//store
import { scheduleStore } from '@/stores/schedule/schedule'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import IntegrationModal from '@/components/atomic-design/molecules/Schedule/IntegrationModal.vue'

// relative components
import CreateSchedule from './components/CreateSchedule.vue'
import Model from '@/enum/modules/Model'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

const route = useRoute()

const oneOnOne = computed(() => oneOnOneStore().entries.find(i => i.one_on_one_id == Number(route.params.one_on_one_id)))

const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_type == Model.OneOnOne && i.scheduleable_id == oneOnOne.value?.one_on_one_id))

let abortController: AbortController

function updateSchedule() {
  if (abortController) {
    abortController.abort()
  }
  abortController = new AbortController()

  scheduleStore()
    .patch(
      Number(schedule.value?.schedule_id),
      props.form,
      abortController
    )
    .then(() => {
      toast.success('Schedule Updated', {
        position: 'top-right',
      })
    })
    .catch((error) => {
      if (error.response?.status == 500) {
        toast.error('Something went wrong.', {
          position: 'top-right',
        })
      }
    })
}

watch(() => schedule.value, () => {
  if (schedule.value) {
    props.form.start_date = schedule.value.start_date
    props.form.start_time = schedule.value.start_time
    props.form.end_time = schedule.value.end_time
    props.form.is_recurring = schedule.value.is_recurring
    props.form.frequency = schedule.value.frequency
    props.form.frequency_number = schedule.value.frequency_number
    props.form.frequency_on = schedule.value.frequency_on
    props.form.frequency_days = schedule.value.frequency_days
  }
}, { immediate: true })

</script>
