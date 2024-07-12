<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Components</h6>
    <h6 class="font-normal text-gray-600 mb-4">
      You can customize the information included into this WIN:WIN Agreement for the following
      components
    </h6>
    <div class="space-y-4">
      <div>
        <Accordion title="Huddle Statistics"
          description="Get the team member's attendance rate in joining his/her huddles.">
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700">Select Huddle</h6>
            <div class="flex basis-14 space-x-4">
              <RadioGroup v-model="form.huddle_setting.is_all_huddles_selected" :options="huddleOptions"
                name="huddle-setting-is_all_huddles_selected" />
            </div>
            <HuddleSearchSelect v-if="form.huddle_setting.is_all_huddles_selected === false" id="specific_huddle"
              @selected-item="form.huddle_setting.huddle_id = $event.huddle_id" useSlot>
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
                <RadioGroup v-model="form.huddle_setting.scope" :options="dateRangeOptions" :class="'flex-wrap'"
                  name="huddle-setting-date-range" />
              </div>
              <div class="flex items-center self-end gap-x-2" v-if="form.huddle_setting.scope === 'specific-range'">
                <DatePicker id="huddle_setting_start_date" :form="form" field="huddle_setting.start_date"
                  format="iii, MMM d, yyyy" :expanded="false" />
                <Fa :icon="['fal', 'arrow-right']" />
                <DatePicker id="huddle_setting_end_date" :form="form" field="huddle_setting.end_date"
                  format="iii, MMM d, yyyy" :expanded="false" />
              </div>
              <div class="flex items-center self-end gap-x-2" v-if="form.huddle_setting.scope === 'quarter-range'">
                <ButtonGroup v-model="selectedQuarterHuddle" :options="quarterOptions" size="sm" />
                <div class="w-26">
                  <Select v-model="selectedYearHuddle" :options="quarterYears" size="sm" />
                </div>
              </div>
            </div>
          </div>
        </Accordion>
      </div>
      <div>
        <Accordion title="OKRx Scoreboards"
          description="Display the team member's scoreboards progress and overall status.">
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700">Select Huddle</h6>
            <div class="flex space-x-4">
              <RadioGroup v-model="form.scoreboard_setting.is_all_huddles_selected" :options="huddleOptions"
                name="okrx-setting-is_all_huddles_selected" />
            </div>
            <HuddleSearchSelect v-if="form.scoreboard_setting.is_all_huddles_selected === false" id="specific_huddle"
              @selected-item="form.scoreboard_setting.huddle_id = $event.huddle_id" useSlot>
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
                <RadioGroup v-model="form.scoreboard_setting.scope" :options="dateRangeOptions" :class="'flex-wrap'"
                  name="scoreboard-date-range" />
              </div>
              <div class="flex items-center self-end gap-x-2" v-if="form.scoreboard_setting.scope === 'specific-range'">
                <DatePicker id="scoreboard_setting_start_date" :form="form" field="scoreboard_setting.start_date"
                  format="iii, MMM d, yyyy" :expanded="false" />
                <Fa :icon="['fal', 'arrow-right']" />
                <DatePicker id="scoreboard_setting_end_date" :form="form" field="scoreboard_setting.end_date"
                  format="iii, MMM d, yyyy" :expanded="false" />
              </div>
              <div class="flex items-center self-end gap-x-2" v-if="form.scoreboard_setting.scope === 'quarter-range'">
                <ButtonGroup v-model="selectedQuarterScoreboard" :options="quarterOptions" size="sm" />
                <div class="w-26">
                  <Select v-model="selectedYearScoreboard" :options="quarterYears" size="sm" />
                </div>
              </div>
            </div>
          </div>
        </Accordion>
      </div>
      <div>
        <Accordion title="Salary Review"
          description="Pull up the salary history of the team members throughout his/her tenure">
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700">No Information Yet</h6>
          </div>
        </Accordion>
      </div>
      <div>
        <Accordion title="Agenda"
          description="Checklist of call-to-actions to be included in achieving the next goal/objective.">
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700">Select Format</h6>
            <div class="flex space-x-4">
              <RadioGroup disabled v-model="form.call_to_action_format" :options="agendaOptions" :class="'flex-wrap'"
                name="agenda-options" />
            </div>
          </div>
        </Accordion>
      </div>
    </div>
  </div>
</template>

<script setup>
// npm dependencies
import { ref, computed, watch } from 'vue';
import { getYear, getMonth, startOfQuarter, endOfQuarter, format } from 'date-fns';

// common components
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import Accordion from './components/Accordion.vue'

const props = defineProps({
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
  { text: 'Quarter Range', value: 'quarter-range' },
  { text: 'Specific Range', value: 'specific-range' }
]

const agendaOptions = [
  { text: 'Checklist', value: 'checklist' },
  { text: 'Textarea', value: 'textarea' }
]


// code here to cater quarter and specific ranges
const getCurrentQuarter = () => {
  const month = getMonth(new Date());
  if (month < 3) return 'q1';
  if (month < 6) return 'q2';
  if (month < 9) return 'q3';
  return 'q4';
};

const getQuarterDates = (year, quarter) => {
  switch (quarter) {
    case 'q1':
      return [startOfQuarter(new Date(year, 0, 1)), endOfQuarter(new Date(year, 2, 31))];
    case 'q2':
      return [startOfQuarter(new Date(year, 3, 1)), endOfQuarter(new Date(year, 5, 30))];
    case 'q3':
      return [startOfQuarter(new Date(year, 6, 1)), endOfQuarter(new Date(year, 8, 30))];
    case 'q4':
      return [startOfQuarter(new Date(year, 9, 1)), endOfQuarter(new Date(year, 11, 31))];
    default:
      return [null, null];
  }
};

// Computed values and refs
const currentYear = computed(() => getYear(new Date()));
const currentQuarter = computed(() => getCurrentQuarter());

const quarterOptions = [
  { label: 'Q1', value: 'q1' },
  { label: 'Q2', value: 'q2' },
  { label: 'Q3', value: 'q3' },
  { label: 'Q4', value: 'q4' },
];

const quarterYears = computed(() => {
  const startYear = getYear(new Date());
  const endYear = 2014;
  return Array.from({ length: startYear - endYear + 1 }, (_, i) => ({ label: startYear - i, value: startYear - i }));
});

const selectedQuarterHuddle = ref(currentQuarter.value);
const selectedQuarterScoreboard = ref(currentQuarter.value);
const selectedYearHuddle = ref(currentYear.value);
const selectedYearScoreboard = ref(currentYear.value);

// Watchers and update functions
const updateQuarterDates = (scope, yearRef, quarterRef) => {
  const updateDates = () => {
    const [quarterStartDate, quarterEndDate] = getQuarterDates(yearRef.value, quarterRef.value);
    if (quarterStartDate && quarterEndDate) {
      props.form[scope].start_date = format(quarterStartDate, 'yyyy-MM-dd');
      props.form[scope].end_date = format(quarterEndDate, 'yyyy-MM-dd');
    }
  };

  watch([quarterRef, yearRef], updateDates, { immediate: true });
};

updateQuarterDates('huddle_setting', selectedYearHuddle, selectedQuarterHuddle);
updateQuarterDates('scoreboard_setting', selectedYearScoreboard, selectedQuarterScoreboard);

const handleScopeChange = (scope, yearRef, quarterRef, currentYear, currentQuarter) => {
  watch(() => props.form[scope].scope, (newScope) => {
    if (newScope === 'specific-range') {
      yearRef.value = currentYear.value;
    } else if (newScope === 'quarter-range') {
      yearRef.value = currentYear.value;
      quarterRef.value = currentQuarter.value;
    }
    // Ensure the dates are updated immediately after changing the scope
    const [quarterStartDate, quarterEndDate] = getQuarterDates(yearRef.value, quarterRef.value);
    if (quarterStartDate && quarterEndDate) {
      props.form[scope].start_date = format(quarterStartDate, 'yyyy-MM-dd');
      props.form[scope].end_date = format(quarterEndDate, 'yyyy-MM-dd');
    }
  }, { immediate: true, deep: true });
};

handleScopeChange('huddle_setting', selectedYearHuddle, selectedQuarterHuddle, currentYear, currentQuarter);
handleScopeChange('scoreboard_setting', selectedYearScoreboard, selectedQuarterScoreboard, currentYear, currentQuarter);

</script>
