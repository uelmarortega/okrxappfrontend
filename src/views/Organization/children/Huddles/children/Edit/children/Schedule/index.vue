<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">Schedule</h6>
    <h6 class="text-gray-600 font-normal mb-6">
      Date, time and frequency that the huddle is happening
    </h6>
    <div class="space-y-4" v-if="schedule || form.reschedule">
      <div v-if="!schedule" class="space-y-2 w-1/3">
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
      <div v-if="schedule && !form.is_recurring" class="space-y-2 w-1/3">
        <label for="start_date" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Start Date
        </label>
        <DatePicker id="start_date" :form="form" field="start_date" :min-date="new Date()" />
      </div>

      <div class="space-y-2">
        <label for="time_slot" class="text-[.875rem] leading-normal text-gray-600 font-normal">Time Slot</label>
        <div id="time_slot" class="w-7/12">
          <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
        </div>
        <YesNoToggle v-model="form.start_automatically" />
        <span class="ml-1 text-gray-500 font-[400] text-sm">Automatically start huddle on the scheduled time</span>
      </div>

      <div>
        <h6 class="font-normal text-gray-700 mb-2">Report duration per member</h6>
        <div class="space-y-1">
          <label for="default_duration_per_member" class="text-base text-gray-500 font-normal">Time allocated for each
            member to report</label>
          <div class="w-32">
            <InputMinute id="default_duration_per_member" v-model="form.default_report_minutes_per_member"
              text="minute(s)" :icon="{ type: 'fal', name: 'hourglass-half' }" />
            <HasError :form="form" field="default_duration_per_member" />
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <h6 class="font-normal text-gray-700">Notifications</h6>
        <YesNoToggle v-model="form.enable_reminder" label="Send Reminder" />
      </div>

      <div class="space-y-1">
        <label for="remind_minutes" class="text-base text-gray-500 font-normal">Members will be notified before the huddle
          starts.</label>
        <div class="w-[10.5rem]">
          <InputMinute id="remind_minutes" v-model="form.reminder_minutes" />
          <HasError :form="form" field="remind_minutes" />
        </div>
      </div>

      <div class="space-y-2">
        <YesNoToggle v-model="form.notify_users" label="Notify members after saving" />
        <p class="text-base text-gray-500 font-normal">
          The huddle member and observers will receive an email invitation to this huddle.
        </p>
      </div>
    </div>
    <div class="space-y-4 bg-gray-100 p-4 rounded" v-else>
      <div>
        <p class="text-base text-gray-500 font-normal">
          This huddle does not have a schedule.
        </p>
        <Button @click="form.reschedule = true" class="mt-4" type="button" variant="primary">
          <Fa :icon="['fal', 'calendar']" class="mr-3"/>
          Reschedule
        </Button>
      </div>
    </div>
    <IntegrationModal :scheduleId="form.schedule_id" class="mt-3" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { Button } from 'flowbite-vue'
import { useRoute } from 'vue-router'
// @ts-ignore
import { HasError } from 'vform/src/components/tailwind'

// stores
import { scheduleStore } from '@/stores/schedule/schedule'
import { huddleStore } from '@/stores/huddle/huddle'

// enums
import Model from '@/enum/modules/Model'

// common components
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
import InputMinute from '@/components/atomic-design/molecules/InputMinute.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import IntegrationModal from '@/components/atomic-design/molecules/Schedule/IntegrationModal.vue'

defineProps({
  form: {
    type: Object,
    required: true
  },
})

const route = useRoute()

// computed
const huddle = computed(() => huddleStore().entries.find(i=> i.huddle_id === Number(route.params.huddle_id)))
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_id === huddle.value?.huddle_id && i.scheduleable_type === Model.Huddle))
</script>
