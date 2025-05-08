<template>
  <div>
    <Popper ref="popper" placement="bottom-start" trigger="click-to-toggle">
      <template #trigger>
        <button size="xs" class="py-1 px-2 dark:text-black-400 dark:hover:text-white">
          <Fa :icon="['fal', 'cog']" />
        </button>
      </template>
      <template #default="{ close }">
        <div class="w-[500px]">
          <div class="p-3 border-b dark:border-b-gray-600 dark:text-white">
            Filter Huddle
          </div>
          <div class="p-3">
            <div class="text-gray-500 dark:text-black-400">
              Select Huddle
            </div>
            <div class="flex">
              <Radio class="w-[200px] mr-3" v-model="form.huddle_setting.is_all_huddles_selected" value="0"
                label="Specific Huddle" />
              <!-- @vue-ignore -->
              <Radio v-model="form.huddle_setting.is_all_huddles_selected" value="1" label="All Huddles" />
            </div>
            <HuddleSelector v-if="form.huddle_setting.is_all_huddles_selected == 0" :win-win-report="winWinReport"
              :form="form" />
          </div>
          <div class="px-3 pb-3">
            <div class="text-gray-500 dark:text-black-400">
              Date Range
            </div>
            <div class="flex">
              <Radio class=" w-auto mr-3" v-model="form.huddle_setting.scope" :value="'all-time'" label="All Time" />
              <Radio class=" w-auto mr-3" v-model="form.huddle_setting.scope" :value="'within-quarter'"
                label="Within the Quarter" />
              <Radio class=" w-auto mr-3" v-model="form.huddle_setting.scope" :value="'quarter-range'"
                label="Quarter Range" />
              <Radio class=" w-auto mr-3" v-model="form.huddle_setting.scope" :value="'specific-range'"
                label="Specific Range" />
            </div>

            <div class="flex items-center gap-x-2" v-if="form.huddle_setting.scope == 'quarter-range'">
              <div v-tippy="`Return to a current quarter and year`" class="mr-1" v-if="!isCurrent"
                @click.stop="setToToday">
                <Fa :icon="['fal', 'undo']" class="dark:text-black-400"/>
              </div>
              <ButtonGroup v-model="selectedQuarter" :options="quarterOptions" size="sm" />
              <div class="w-26">
                <Select v-model="selectedYear" :options="quarterYears" size="sm" />
              </div>
            </div>

            <div class="flex gap-x-2" v-if="form.huddle_setting.scope == 'specific-range'">
              <DatePicker id="start_date" :form="form" field="huddle_setting.start_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="w-full" isFormInput/>
              <Fa :icon="['fal', 'arrow-right']" class="self-center dark:text-black-400" />
              <DatePicker id="end_date" :form="form" field="huddle_setting.end_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="w-full" isFormInput/>
            </div>

          </div>
          <div class="p-3 pt-0 flex">
            <div class="ml-auto">
              <Button @click="submit(); close()" :disabled="form.busy">
                Save
              </Button>
            </div>
          </div>
        </div>
      </template>
    </Popper>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, type PropType, watchEffect } from 'vue';
import { Radio, Button } from 'flowbite-vue'
import { getYear, getMonth, startOfQuarter, endOfQuarter, format, isSameDay, startOfDay, getDate } from 'date-fns';

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { timerStore } from '@/stores/timer'

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
// import Input from '@/components/atomic-design/atoms/Input.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

// relative components
import HuddleSelector from './components/HuddleSelector.vue';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

// state
const form = ref(new Form({
  huddle_setting: {
    is_all_huddles_selected: null,
    huddle_id: null,
    scope: null,
    start_date: null,
    end_date: null,
  }
}))

const { currentDate, setCurrentDate } = winWinReportStore();
const isCurrent = computed(() => isSameDay(timerStore().date, winWinReportStore().currentDate))


const currentQuarter = computed(() => {
  const month = getMonth(currentDate);
  if (month < 3) return 'q1';
  if (month < 6) return 'q2';
  if (month < 9) return 'q3';
  return 'q4';
});

const selectedQuarter = ref(currentQuarter.value);

const quarterOptions = [
  { label: 'Q1', value: 'q1' },
  { label: 'Q2', value: 'q2' },
  { label: 'Q3', value: 'q3' },
  { label: 'Q4', value: 'q4' },
]
const quarterYears = computed(() => {
  const startYear = getYear(new Date());
  const endYear = 2014;
  const years = [];

  years.push({
    label: selectedYear.value,
    value: selectedYear.value,
    isActive: true // Set isActive to true for selected year
  });

  for (let year = startYear; year >= endYear; year--) {
    years.push({
      label: year,
      value: year,
      isActive: false
    });
  }

  const selectedIndex = years.findIndex(year => year.value === selectedYear.value);
  if (selectedIndex !== -1) {
    years[selectedIndex].isActive = true;
  }

  return years;
});
const selectedYear = ref(currentDate.getFullYear())


// functions
function submit() {
  winWinReportStore().patch(props.winWinReport.win_win_report_id, form.value, null, true)
}

function setToToday() {
  const today = startOfDay(new Date());

  // Update selectedQuarter and selectedYear
  const todayYear = getYear(today);
  const todayMonth = getMonth(today);
  let quarter;

  if (todayMonth < 3) quarter = 'q1';
  else if (todayMonth < 6) quarter = 'q2';
  else if (todayMonth < 9) quarter = 'q3';
  else quarter = 'q4';

  selectedYear.value = todayYear;
  selectedQuarter.value = quarter;


  setCurrentDate(today);
}

function getQuarterFromDate(date: Date): string {
  const month = date.getMonth();
  if (month < 3) return 'q1';
  if (month < 6) return 'q2';
  if (month < 9) return 'q3';
  return 'q4';
}

watch(() => props.winWinReport.huddle_setting, (dateSetting) => {
  form.value.fill({ huddle_setting: props.winWinReport.huddle_setting })

  if (dateSetting.start_date && dateSetting.end_date) {
    const startQuarter = getQuarterFromDate(new Date(dateSetting.start_date));
    selectedQuarter.value = startQuarter;
    selectedYear.value = new Date(dateSetting.start_date).getFullYear();
  }

}, { immediate: true, deep: true })

watch([selectedQuarter, selectedYear], ([newQuarter, newYear]) => {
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

  if (form.value.huddle_setting.scope == 'quarter-range') {
    form.value.huddle_setting.start_date = format(startOfQuarter(winWinReportStore().startOfQuarter), 'yyyy-MM-dd')
    form.value.huddle_setting.end_date = format(endOfQuarter(winWinReportStore().endOfQuarter), 'yyyy-MM-dd')
  }

}, { immediate: true });

watch(currentDate, (newDate) => {
  selectedYear.value = newDate.getFullYear();
});

watchEffect(() => {
  if (form.value.huddle_setting.scope == 'quarter-range') {
    form.value.huddle_setting.start_date = format(startOfQuarter(winWinReportStore().startOfQuarter), 'yyyy-MM-dd')
    form.value.huddle_setting.end_date = format(endOfQuarter(winWinReportStore().endOfQuarter), 'yyyy-MM-dd')
  }
})

</script>