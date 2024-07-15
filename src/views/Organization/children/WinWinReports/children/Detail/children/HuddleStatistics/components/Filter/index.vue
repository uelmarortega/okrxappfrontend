<template>
  <div>
    <Popper ref="popper" placement="bottom-start" trigger="click-to-toggle">
      <template #trigger>
        <button size="xs" class="py-1 px-2">
          <Fa :icon="['fal', 'cog']" />
        </button>
      </template>
      <template #default="{ close }">
        <div class="w-[500px]">
          <div class="p-3 border-b">
            Filter Huddle
          </div>
          <div class="p-3">
            <div class="text-gray-500">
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
            <div class="text-gray-500">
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

            <div class="flex gap-x-2" v-if="form.huddle_setting.scope == 'quarter-range'">
              <ButtonGroup v-model="selectedQuarter" :options="quarterOptions" size="sm" />
              <div class="w-26">
                <Select v-model="selectedYear" :options="quarterYears" size="sm" />
              </div>
            </div>


            <div class="flex gap-x-2" v-if="form.huddle_setting.scope == 'specific-range'">
              <Input ref="input" v-model="form.huddle_setting.start_date" type="date" />
              <Fa :icon="['fal', 'arrow-right']" class="self-center" />
              <Input ref="input" v-model="form.huddle_setting.end_date" type="date" />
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
import { getYear, getMonth, startOfQuarter, endOfQuarter, format } from 'date-fns';

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import Input from '@/components/atomic-design/atoms/Input.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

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

const currentYear = computed(() => getYear(new Date()));
const currentQuarter = computed(() => getCurrentQuarter());
const getCurrentQuarter = () => {
  const month = getMonth(new Date());
  if (month < 3) return 'q1';
  if (month < 6) return 'q2';
  if (month < 9) return 'q3';
  return 'q4';
};
const selectedQuarter = ref(currentQuarter.value)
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

  for (let year = startYear; year >= endYear; year--) {
    years.push({ label: year, value: year });
  }

  return years;
});
const selectedYear = ref(quarterYears.value[0].value);


const updateQuarterDates = () => {
  const year = parseInt(selectedYear.value.toString(), 10);
  let quarterStartDate, quarterEndDate;

  switch (selectedQuarter.value) {
    case 'q1':
      quarterStartDate = startOfQuarter(new Date(year, 0, 1));
      quarterEndDate = endOfQuarter(new Date(year, 2, 31));
      break;
    case 'q2':
      quarterStartDate = startOfQuarter(new Date(year, 3, 1));
      quarterEndDate = endOfQuarter(new Date(year, 5, 30));
      break;
    case 'q3':
      quarterStartDate = startOfQuarter(new Date(year, 6, 1));
      quarterEndDate = endOfQuarter(new Date(year, 8, 30));
      break;
    case 'q4':
      quarterStartDate = startOfQuarter(new Date(year, 9, 1));
      quarterEndDate = endOfQuarter(new Date(year, 11, 31));
      break;
  }

  if (quarterStartDate && quarterEndDate) {
    form.value.huddle_setting.start_date = format(quarterStartDate, 'yyyy-MM-dd');
    form.value.huddle_setting.end_date = format(quarterEndDate, 'yyyy-MM-dd');
  }
};

// functions
function submit() {
  winWinReportStore().patch(props.winWinReport.win_win_report_id, form.value, null, true)
}


watch(() => props.winWinReport.huddle_setting, () => {
  form.value.huddle_setting.is_all_huddles_selected = props.winWinReport.huddle_setting.is_all_huddles_selected
  form.value.huddle_setting.huddle_id = props.winWinReport.huddle_setting.huddle_id
  form.value.huddle_setting.scope = props.winWinReport.huddle_setting.scope
  form.value.huddle_setting.start_date = props.winWinReport.huddle_setting.start_date
  form.value.huddle_setting.end_date = props.winWinReport.huddle_setting.end_date
}, { immediate: true, deep: true })


watch(quarterYears, (newYears) => {
  if (!newYears.find(year => year.value === selectedYear.value)) {
    selectedYear.value = newYears[0].value;
  }
});
watch([selectedQuarter, selectedYear], updateQuarterDates, { immediate: true });
watch(() => form.value.huddle_setting.scope, (newScope) => {
  if (newScope === 'specific-range') {
    // Reset to current year for specific range
    selectedYear.value = currentYear.value;
  } else if (newScope === 'quarter-range') {
    // Reset to current year and current quarter for quarter range
    selectedYear.value = currentYear.value;
    selectedQuarter.value = currentQuarter.value;
    updateQuarterDates()
  }
}, { immediate: true, deep: true });

</script>