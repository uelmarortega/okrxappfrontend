<template>
  <div class="relative" ref="datepicker">
    <div class="flex items-center justify-between">
      <div class="relative cursor-pointer select-none" @click="isOpen = !isOpen">
        <div class="absolute left-3" :class="isStaticStyle ? 'top-[10%]' : ' top-[20%]'">
          <Fa :icon="['fal', 'calendar']" size="lg" class="dark:text-white" />
        </div>
        <div>
          <div id="date-string"
            class="flex items-center w-full text-base border rounded-md pl-[40px] pr-[10px] text-gray-900 font-semibold dark:text-white dark:border-gray-600"
            :class="[
        isOpen ? 'ring-2 ring-blue-300' : '',
        isStaticStyle ? 'h-[21.2px]' : 'h-[33.2px]'
      ]">
            {{ dateFormatString }}
          </div>
        </div>
      </div>

      <div v-if="!isLabelLoad" class="uppercase text-primary font-semibold dark:text-white" v-tippy="'Filtered by range'"> {{
        currentLabel }}
      </div>
      <div v-else class="flex items-center">
        <Spinner color="purple" class="mr-1" size="5" />
      </div>
    </div>

    <Transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
      <div v-if="isOpen"
        class="mt-2 pb-4 absolute z-10 border-t border-gray-200 bg-white w-[500px] rounded-md shadow-lg dark:bg-black-600 dark:border-t-gray-600"
        :class="isStaticStyle ? 'right-[7rem]' : ''">

        <div class="date-ranges flex itesm-center space-x-4 p-4 bg-[#F9FAFC] dark:bg-black-600">
          <div class="w-full">
            <label for="start_date" class="text-[.875rem] leading-normal text-gray-700 font-normal dark:text-black-400">
              Start Date
            </label>
            <div class="flex items-start space-x-2 mt-1" id="start_date">
              <div class="w-full">
                <input :value="formattedDate(form.from)"
                  class="!bg-white text-gray-900 border-gray-300 text-[14px] w-full rounded-md border px-[10px] py-[8px] dark:!bg-black-700 dark:border-gray-600 dark:text-white"
                  disabled />
              </div>
            </div>
          </div>
          <div class="w-full" :class="{ 'invisible': view == 'today' || view == 'yesterday' }">
            <label for="end_date" class="text-[.875rem] leading-normal text-gray-700 font-normal dark:text-black-400">
              End Date
            </label>
            <div class="flex items-start space-x-2 mt-1" id="end_date">
              <div class="w-full">
                <input :value="formattedDate(form.to)"
                  class="!bg-white text-gray-900 border-gray-300 text-[14px] w-full rounded-md border px-[10px] py-[8px] dark:!bg-black-700 dark:border-gray-600 dark:text-white"
                  disabled />
              </div>
            </div>
          </div>
        </div>

        <div class="border-t py-2 dark:border-t-gray-600"></div>

        <div class="px-4 flex space-x-4">
          <div class="border-r w-[150px] dark:border-r-gray-600">
            <div class="text-gray-500 text-base mb-2 dark:text-black-400">Quick Select</div>
            <div v-for="(item, index) in quickSelect" :key="index" class="cursor-pointer mb-1 dark:text-black-400"
              :class="view === item.view ? 'active text-primary font-semibold dark:text-white' : 'text-gray-700 dark:text-black-400'"
              @click="setView(item.view)">
              {{ item.label }}
            </div>
          </div>

          <VDatePicker ref="datepickerCalendar" class="w-full" v-model.range="range" mode="date"
            :title-position="titlePosition" :expanded="expanded" @click="setCustomDate" :is-dark="isDark" />

        </div>


        <div class="border-t py-2 mt-4 dark:border-t-gray-600"></div>

        <div class="flex items-center justify-between px-4 space-x-4">

          <Button size="md" @click="discard" color="light" :disabled="view == cookieTeramindRange"
            class="rounded-md w-full dark:!text-white dark:!bg-black-600 dark:focus:ring-0"> Discard </Button>
          <Button size="md" @click="apply" color="blue" class="rounded-md w-full"> Apply </Button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, onMounted, nextTick, type PropType } from 'vue'
import { format, startOfWeek, endOfWeek, startOfDay, endOfDay, subDays, startOfMonth, endOfMonth, subMonths } from 'date-fns'
import { onClickOutside } from '@vueuse/core'
import { Button, Spinner } from 'flowbite-vue'
import Cookies from 'js-cookie'

// store
import { useThemeStore } from '@/stores/theme/theme'

// enums
import Model from '@/enum/modules/Model';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

type ActionableData = OneOnOne | WinWinReport

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
    required: true
  },
  actionableType: {
    type: String,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  titlePosition: {
    type: String,
    default: 'left'
  },
  expanded: {
    type: Boolean,
    default: true
  },
  isStaticStyle: Boolean,
})

const emit = defineEmits(['applied', 'view'])
const datepickerCalendar = ref(null)
const datepicker = ref(null)
const isOpen = ref(false)
const cookieTeramindRange = ref<string | null>('this-week');
  const isDark = computed(() => useThemeStore().theme === "dark")

const range = ref({
  start: startOfWeek(new Date()),
  end: endOfWeek(new Date())
});

// const minDate = computed(() => startOfDay(range.value.start));
// const maxDate = computed(() => new Date());

const dateFormatString = computed(() => {
  const start = range.value.start;
  const end = range.value.end;

  if (view.value === 'today') {
    return formatDateParent(start);
  } else if (view.value === 'yesterday') {
    return formatDateParent(start);
  } else if (view.value === 'this-week' || view.value === 'last-week' || view.value === 'this-month' || view.value === 'last-month' || view.value === 'range') {
    return `${formatDateParent(start)} - ${formatDateParent(end)}`;
  }
  return 'No Date Selected';
});

const view = ref('this-week')
const isLabelLoad = ref(false)
const quickSelect = [
  { label: 'Today', view: 'today' },
  { label: 'Yesterday', view: 'yesterday' },
  { label: 'This week', view: 'this-week' },
  { label: 'Last week', view: 'last-week' },
  { label: 'This month', view: 'this-month' },
  { label: 'Last month', view: 'last-month' },
]

const currentLabel = computed(() => {
  const selected = quickSelect.find(item => item.view === view.value);
  return selected ? selected.label : '';
});

const setView = (newView: string) => {
  view.value = newView;
  const now = new Date();
  switch (view.value) {
    case 'today': {
      range.value = { start: startOfDay(now), end: endOfDay(now) };
      break;
    }
    case 'yesterday': {
      const yesterday = subDays(now, 1);
      range.value = { start: startOfDay(yesterday), end: endOfDay(yesterday) };
      break;
    }
    case 'this-week': {
      range.value = { start: startOfWeek(now), end: endOfWeek(now) };
      break;
    }
    case 'last-week': {
      const lastWeek = subDays(now, 7);
      range.value = { start: startOfWeek(lastWeek), end: endOfWeek(lastWeek) };
      break;
    }
    case 'this-month': {
      range.value = { start: startOfMonth(now), end: endOfMonth(now) };
      break;
    }
    case 'last-month': {
      const lastMonth = subMonths(now, 1);
      range.value = { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth) };
      break;
    }
    case 'range': {
      range.value = { start: new Date(props.form.from), end: new Date(props.form.to) };
      break;
    }
  }

  emit('view', view.value);
};

const formatDateParent = (date: any) => format(date, 'd MMMM yyyy');
const formatDateSub = (date: any) => format(date, 'yyyy-MM-dd');


watch(range, (newRange) => {

  // if (newRange.start >= newRange.end) {
  //   newRange.start = subDays(newRange.end, 1);
  // }
  props.form.from = formatDateSub(startOfDay(newRange.start));
  props.form.to = formatDateSub(endOfDay(newRange.end));

}, { immediate: true });


watch(() => props.form, (newForm) => {
  range.value.start = new Date(newForm.from);
  range.value.end = new Date(newForm.to);
}, { immediate: true, deep: true });

const discard = () => {
  isOpen.value = false;
  // @ts-ignore
  setView(cookieTeramindRange.value)
};

const modelIdListener = computed(() => {
  // 1:1
  if (props.actionableType === Model.OneOnOne) {
    return props.actionableData?.one_on_one_id
  } else {
    // win:win
    // @ts-ignore
    return props.actionableData?.win_win_report_id
  }
})

const apply = () => {
  isOpen.value = false;
  emit('applied')

  isLabelLoad.value = true;
  setTimeout(() => {
    Cookies.set(`teramind_range_type_id_${modelIdListener.value}_${props.actionableType}`, view.value, { expires: 365 })
    cookieTeramindRange.value = view.value
  }, 100);

  setTimeout(() => {
    nextTick(() => {
      isLabelLoad.value = false
    });
  }, 500);
};

function setCustomDate() {
  view.value = 'range'
  Cookies.set(`teramind_range_type_id_${modelIdListener.value}_${props.actionableType}`, 'range', { expires: 365 })
  // range.value.end = new Date()
}

function formattedDate(dateString: any) {
  const date = new Date(dateString);
  return isNaN(date.getTime()) ? '' : format(date, 'MM/dd/yyyy');
}

onMounted(() => {

  const teramindRangeType = Cookies.get(`teramind_range_type_id_${modelIdListener.value}_${props.actionableType}`);
  cookieTeramindRange.value = teramindRangeType ?? null;

  if (cookieTeramindRange.value !== null) {
    setView(cookieTeramindRange.value);
  } else {
    setView('this-week') // ensure the default is this-week
    Cookies.set(`teramind_range_type_id_${modelIdListener.value}_${props.actionableType}`, 'this-week', { expires: 365 })
  }
})

onClickOutside(datepicker, () => {
  isOpen.value = false;
  if (cookieTeramindRange.value !== null) {
    setView(cookieTeramindRange.value);
  }
});
</script>
