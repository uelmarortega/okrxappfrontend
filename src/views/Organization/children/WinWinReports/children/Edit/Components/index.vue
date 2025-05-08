<template>
  <div class="">
    <h6 class="font-normal text-gray-900 dark:text-white">Components</h6>
    <h6 class="font-normal text-gray-600 mb-4 dark:text-black-400">
      You can customize the information included into this WIN:WIN Agreement for the following
      components
    </h6>
    <div class="space-y-4">
      <div>
        <Accordion title="Huddle Statistics"
          description="Get the team member's attendance rate in joining his/her huddles.">
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700 dark:text-black-400">Select Huddle</h6>
            <div class="flex basis-14 space-x-4">
              <RadioGroup v-model="form.huddle_setting.is_all_huddles_selected" :options="huddleOptions"
                name="huddle-setting-is_all_huddles_selected" />
            </div>
            <HuddleSearchSelect v-if="form.huddle_setting.is_all_huddles_selected === false" id="specific_huddle"
              @selected-item="form.huddle_setting.huddle_id = $event.huddle_id" useSlot>
              <template v-slot:default="item">
                <div class="block space-y-1">
                  <p class="text-sm dark:text-white">{{ item.name }}</p>
                  <p class="text-sm text-gray-500 dark:text-black-400">{{ item.huddle_users.length }} team members</p>
                </div>
              </template>
            </HuddleSearchSelect>
            <h6 class="font-normal text-gray-700 dark:text-black-400">Date Range</h6>
            <div class="flex justify-between">
              <div class="flex gap-x-4 gap-y-2 w-1/2 whitespace-nowrap">
                <RadioGroup v-model="form.huddle_setting.scope" :options="dateRangeOptions" :class="'flex-wrap'"
                  name="huddle-setting-date-range" />
              </div>
              <div class="flex items-center self-end gap-x-2" v-if="form.huddle_setting.scope === 'specific-range'">
                <DatePicker id="huddle_setting_start_date" :form="form" field="huddle_setting.start_date"
                  format="iii, MMM d, yyyy" :expanded="false" />
                <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400" />
                <DatePicker id="huddle_setting_end_date" :form="form" field="huddle_setting.end_date"
                  format="iii, MMM d, yyyy" :expanded="false" />
              </div>
              <div class="flex items-center self-end gap-x-2" v-if="form.huddle_setting.scope === 'quarter-range'">
                <div v-tippy="`Return to a current quarter and year`" class="mr-1" v-if="!isCurrent"
                  @click.stop="setToToday">
                  <Fa :icon="['fal', 'undo']" class="dark:text-black-400" />
                </div>
                <ButtonGroup v-model="selectedQuarterHuddle" :options="quarterOptions" size="sm" />
                <div class="w-26">
                  <Select v-model="selectedYearHuddle" :options="quarterYearsHuddle" size="sm" />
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
            <h6 class="font-normal text-gray-700 dark:text-black-400">Select Huddle</h6>
            <div class="flex space-x-4">
              <RadioGroup v-model="form.scoreboard_setting.is_all_huddles_selected" :options="huddleOptions"
                name="okrx-setting-is_all_huddles_selected" />
            </div>
            <HuddleSearchSelect v-if="form.scoreboard_setting.is_all_huddles_selected === false" id="specific_huddle"
              @selected-item="form.scoreboard_setting.huddle_id = $event.huddle_id" useSlot>
              <template v-slot:default="item">
                <div class="block space-y-1">
                  <p class="text-sm dark:text-white">{{ item.name }}</p>
                  <p class="text-sm text-gray-500 dark:text-black-400">{{ item.huddle_users.length }} team members</p>
                </div>
              </template>
            </HuddleSearchSelect>
            <h6 class="font-normal text-gray-700 dark:text-black-400">Date Range</h6>
            <div class="flex justify-between">
              <div class="flex flex-wrap gap-2 w-2/5">
                <RadioGroup v-model="form.scoreboard_setting.scope" :options="dateRangeOptions" :class="'flex-wrap'"
                  name="scoreboard-date-range" />
              </div>
              <div class="flex items-center self-end gap-x-2" v-if="form.scoreboard_setting.scope === 'specific-range'">
                <DatePicker id="scoreboard_setting_start_date" :form="form" field="scoreboard_setting.start_date"
                  format="iii, MMM d, yyyy" :expanded="false" />
                <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400"/>
                <DatePicker id="scoreboard_setting_end_date" :form="form" field="scoreboard_setting.end_date"
                  format="iii, MMM d, yyyy" :expanded="false" />
              </div>
              <div class="flex items-center self-end gap-x-2" v-if="form.scoreboard_setting.scope === 'quarter-range'">
                <div v-tippy="`Return to a current quarter and year`" class="mr-1" v-if="!isCurrent"
                  @click.stop="setToToday">
                  <Fa :icon="['fal', 'undo']" class="dark:text-black-400" />
                </div>
                <ButtonGroup v-model="selectedQuarterScoreboard" :options="quarterOptions" size="sm" />
                <div class="w-26">
                  <Select v-model="selectedYearScoreboard" :options="quarterYearsScoreboard" size="sm" />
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
            <h6 class="font-normal text-gray-700 dark:text-black-400">No Information Yet</h6>
          </div>
        </Accordion>
      </div>
      <div>
        <Accordion title="Agenda"
          description="Checklist of call-to-actions to be included in achieving the next goal/objective.">
          <div class="space-y-4">
            <h6 class="font-normal text-gray-700 dark:text-black-400">Select Format</h6>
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
import { ref, computed, watch, watchEffect } from 'vue'
import { getYear, getMonth, startOfQuarter, endOfQuarter, format, isSameDay, getDate, startOfDay } from 'date-fns'


// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { timerStore } from '@/stores/timer'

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


const { setCurrentDate } = winWinReportStore();
const isCurrent = computed(() => isSameDay(timerStore().date, winWinReportStore().currentDate))


function getQuarterFromDate(date) {
  const month = date.getMonth();
  if (month < 3) return 'q1';
  if (month < 6) return 'q2';
  if (month < 9) return 'q3';
  return 'q4';
}

const selectedQuarterHuddle = ref(getQuarterFromDate(new Date()));
const selectedYearHuddle = ref(getYear(new Date()));
const selectedQuarterScoreboard = ref(getQuarterFromDate(new Date()));
const selectedYearScoreboard = ref(getYear(new Date()));

const quarterOptions = [
  { label: 'Q1', value: 'q1' },
  { label: 'Q2', value: 'q2' },
  { label: 'Q3', value: 'q3' },
  { label: 'Q4', value: 'q4' },
]

const quarterYearsHuddle = computed(() => {
  const startYear = getYear(new Date());
  const endYear = 2014;
  const years = generateYearsArray(selectedYearHuddle.value, startYear, endYear);
  return years;
});

const quarterYearsScoreboard = computed(() => {
  const startYear = getYear(new Date());
  const endYear = 2014;
  const years = generateYearsArray(selectedYearHuddle.value, startYear, endYear);
  return years;
});

function generateYearsArray(selectedYear, startYear, endYear) {
  const years = [];

  years.push({
    label: selectedYear,
    value: selectedYear,
    isActive: true // Set isActive to true for selected year
  });

  for (let year = startYear; year >= endYear; year--) {
    years.push({
      label: year,
      value: year,
      isActive: false
    });
  }

  const selectedIndex = years.findIndex(year => year.value === selectedYear);
  if (selectedIndex !== -1) {
    years[selectedIndex].isActive = true;
  }

  return years;
}

function setToToday() {
  const today = startOfDay(new Date());
  const todayMonth = getMonth(today);
  let quarter;

  if (todayMonth < 3) quarter = 'q1';
  else if (todayMonth < 6) quarter = 'q2';
  else if (todayMonth < 9) quarter = 'q3';
  else quarter = 'q4';

  setCurrentDate(today);

  return quarter;
}


watch([() => props.form.huddle_setting, () => props.form.scoreboard_setting], ([huddleSetting, scoreboardSetting]) => {

  if (huddleSetting.start_date && huddleSetting.end_date) {
    const startQuarter = getQuarterFromDate(new Date(huddleSetting.start_date));
    selectedQuarterHuddle.value = startQuarter;
    selectedYearHuddle.value = new Date(huddleSetting.start_date).getFullYear();
  }

  if (scoreboardSetting.start_date && scoreboardSetting.end_date) {
    const startQuarter = getQuarterFromDate(new Date(scoreboardSetting.start_date));
    selectedQuarterScoreboard.value = startQuarter;
    selectedYearScoreboard.value = new Date(scoreboardSetting.start_date).getFullYear();
  }

}, { immediate: true, deep: true })



watch([selectedQuarterHuddle, selectedYearHuddle], ([newQuarter, newYear]) => {
  let newDate;
  switch (newQuarter) {
    case 'q1':
      newDate = new Date(newYear, 0, getDate(new Date()));
      break;
    case 'q2':
      newDate = new Date(newYear, 3, getDate(new Date()));
      break;
    case 'q3':
      newDate = new Date(newYear, 6, getDate(new Date()));
      break;
    case 'q4':
      newDate = new Date(newYear, 9, getDate(new Date()));
      break;
  }
  // @ts-ignore
  setCurrentDate(newDate);

  if (props.form.huddle_setting.scope == 'quarter-range') {
    props.form.huddle_setting.start_date = format(startOfQuarter(winWinReportStore().startOfQuarter), 'yyyy-MM-dd')
    props.form.huddle_setting.end_date = format(endOfQuarter(winWinReportStore().endOfQuarter), 'yyyy-MM-dd')
  }

}, { immediate: true });


watch([selectedQuarterScoreboard, selectedYearScoreboard], ([newQuarter, newYear]) => {
  let newDate;
  switch (newQuarter) {
    case 'q1':
      newDate = new Date(newYear, 0, getDate(new Date()));
      break;
    case 'q2':
      newDate = new Date(newYear, 3, getDate(new Date()));
      break;
    case 'q3':
      newDate = new Date(newYear, 6, getDate(new Date()));
      break;
    case 'q4':
      newDate = new Date(newYear, 9, getDate(new Date()));
      break;
  }
  // @ts-ignore
  setCurrentDate(newDate);

  if (props.form.scoreboard_setting.scope == 'quarter-range') {
    props.form.scoreboard_setting.start_date = format(startOfQuarter(winWinReportStore().startOfQuarter), 'yyyy-MM-dd')
    props.form.scoreboard_setting.end_date = format(endOfQuarter(winWinReportStore().endOfQuarter), 'yyyy-MM-dd')
  }

}, { immediate: true });



watchEffect(() => {
  if (props.form.huddle_setting.scope == 'quarter-range') {
    props.form.huddle_setting.start_date = format(startOfQuarter(winWinReportStore().startOfQuarter), 'yyyy-MM-dd')
    props.form.huddle_setting.end_date = format(endOfQuarter(winWinReportStore().endOfQuarter), 'yyyy-MM-dd')
  }

  if (props.form.scoreboard_setting.scope == 'quarter-range') {
    props.form.scoreboard_setting.start_date = format(startOfQuarter(winWinReportStore().startOfQuarter), 'yyyy-MM-dd')
    props.form.scoreboard_setting.end_date = format(endOfQuarter(winWinReportStore().endOfQuarter), 'yyyy-MM-dd')
  }
})

</script>
