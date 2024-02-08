<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Components</h6>
    <h6 class="font-normal text-gray-600 mb-4">
      You can customize the information included into this WIN:WIN Agreement for the following
      components
    </h6>
    <div class="space-y-4">
      <div>
        <Accordion
          title="Huddle Statistics"
          description="Get the team member's attendance rate in joining his/her huddles."
        >
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700">Select Huddle</h6>
            <div class="flex basis-14 space-x-4">
              <RadioGroup
                v-model="form.huddle_setting.is_all_huddles_selected"
                :options="huddleOptions"
                name="huddle-setting-is_all_huddles_selected"
              />
            </div>
            <HuddleSearchSelect
              v-if="form.huddle_setting.is_all_huddles_selected === false"
              id="specific_huddle"
              @selected-item="form.huddle_setting.huddle_id = $event.huddle_id"
              useSlot
            >
              <template v-slot:default="item">
                <div class="block space-y-1">
                  <p class="text-sm">{{ item.name }}</p>
                  <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
                </div>
              </template>
            </HuddleSearchSelect>
            <h6 class="font-normal text-gray-700">Date Range</h6>
            <div class="flex justify-between">
              <div class="flex gap-x-4 gap-y-2 w-1/2 whitespace-nowrap">
                <RadioGroup
                  v-model="form.huddle_setting.scope"
                  :options="dateRangeOptions"
                  :class="'flex-wrap'"
                  name="huddle-setting-date-range"
                />
              </div>
              <div
                class="flex items-center self-end gap-x-2"
                v-if="form.huddle_setting.scope === 'specific-range'"
              >
                <DatePicker
                  id="huddle_setting_start_date"
                  :form="form"
                  field="huddle_setting.start_date"
                  format="iii, MMM d, yyyy"
                  :expanded="false"
                />
                <Fa :icon="['fal', 'arrow-right']" />
                <DatePicker
                  id="huddle_setting_end_date"
                  :form="form"
                  field="huddle_setting.end_date"
                  format="iii, MMM d, yyyy"
                  :expanded="false"
                />
              </div>
            </div>
          </div>
        </Accordion>
      </div>
      <div>
        <Accordion
          title="OKRx Scoreboards"
          description="Display the team member's scoreboards progress and overall status."
        >
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700">Select Huddle</h6>
            <div class="flex space-x-4">
              <RadioGroup
                v-model="form.scoreboard_setting.is_all_huddles_selected"
                :options="huddleOptions"
                name="okrx-setting-is_all_huddles_selected"
              />
            </div>
            <HuddleSearchSelect
              v-if="form.scoreboard_setting.is_all_huddles_selected === false"
              id="specific_huddle"
              @selected-item="form.scoreboard_setting.huddle_id = $event.huddle_id"
              useSlot
            >
              <template v-slot:default="item">
                <div class="block space-y-1">
                  <p>{{ item.name }}</p>
                  <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
                </div>
              </template>
            </HuddleSearchSelect>
            <h6 class="font-normal text-gray-700">Date Range</h6>
            <div class="flex justify-between">
              <div class="flex flex-wrap gap-2 w-2/5">
                <RadioGroup
                  v-model="form.scoreboard_setting.scope"
                  :options="dateRangeOptions"
                  :class="'flex-wrap'"
                  name="scoreboard-date-range"
                />
              </div>
              <div
                class="flex items-center self-end gap-x-2"
                v-if="form.scoreboard_setting.scope === 'specific-range'"
              >
                <DatePicker
                  id="scoreboard_setting_start_date"
                  :form="form"
                  field="scoreboard_setting.start_date"
                  format="iii, MMM d, yyyy"
                  :expanded="false"
                />
                <Fa :icon="['fal', 'arrow-right']" />
                <DatePicker
                  id="scoreboard_setting_end_date"
                  :form="form"
                  field="scoreboard_setting.end_date"
                  format="iii, MMM d, yyyy"
                  :expanded="false"
                />
              </div>
            </div>
          </div>
        </Accordion>
      </div>
      <div>
        <Accordion
          title="Salary Review"
          description="Pull up the salary history of the team members throughout his/her tenure"
        >
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700">No Information Yet</h6>
          </div>
        </Accordion>
      </div>
      <div>
        <Accordion
          title="Agenda"
          description="Checklist of call-to-actions to be included in achieving the next goal/objective."
        >
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700">Select Format</h6>
            <div class="flex space-x-4">
              <RadioGroup disabled
                v-model="form.call_to_action_format"
                :options="agendaOptions"
                :class="'flex-wrap'"
                name="agenda-options"
              />
            </div>
          </div>
        </Accordion>
      </div>
    </div>
  </div>
</template>

<script setup>
import Accordion from './components/Accordion.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})

const huddleOptions = [
  { text: 'Specific Huddle', value: false },
  { text: 'All Huddle', value: true }
]

const dateRangeOptions = [
  { text: 'All Time', value: 'all-time' },
  { text: 'Within the Quarter', value: 'within-quarter' },
  { text: 'Specific Range', value: 'specific-range' }
]

const agendaOptions = [
  { text: 'Checklist', value: 'checklist' },
  { text: 'Textarea', value: 'textarea' }
]
</script>
