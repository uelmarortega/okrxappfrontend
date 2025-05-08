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
            <div v-for="(item, index) in quickSelect" :key="index" class="cursor-pointer mb-1"
              :class="view === item.view ? 'active text-primary font-semibold dark:text-white' : 'text-gray-700 dark:text-black-400'"
              @click="setView(item.view)">
              {{ item.label }}
            </div>
          </div>

          <VDatePicker ref="datepickerCalendar" class="w-full" v-model="selectedDate" mode="date"
            :title-position="titlePosition" :expanded="expanded" :attributes="[...weekAttributes, currentDateAttribute]"
            :first-day-of-week="2" @update:model-value="setCustomWeekRange" :select-attribute="selectAttribute" :is-dark="isDark"/>

        </div>


        <div class="border-t py-2 mt-4 dark:border-t-gray-600"></div>

        <div class="flex items-center justify-between px-4 space-x-4">

          <Button size="md" @click.stop="discard" color="light"  class="rounded-md w-full dark:!text-white dark:!bg-black-600 dark:focus:ring-0"> Discard </Button>
          <Button size="md" @click="apply" color="blue" class="rounded-md w-full" :disabled="!selectedDate"> Apply
          </Button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, onMounted } from 'vue'
import { format, startOfWeek, endOfWeek, startOfDay, endOfDay, subDays, parseISO } from 'date-fns'
import { onClickOutside } from '@vueuse/core'
import { Button } from 'flowbite-vue'

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';
import { useThemeStore } from '@/stores/theme/theme'

const props = defineProps({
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

const selectedDate = ref(new Date()); // Tracks the selected date

const emit = defineEmits(['applied', 'view'])
const datepicker = ref(null)
const isOpen = ref(false)
const isDark = computed(() => useThemeStore().theme === "dark")

const range = ref({
  start: startOfWeek(new Date(), { weekStartsOn: 1 }),
  end: endOfWeek(new Date(), { weekStartsOn: 1 }),
});

const currentDate = computed(() => taskPriorityStore().current_date)

// First and last days of the current week
const firstDayOfWeek = computed(() =>
  startOfWeek(parseISO(currentDate.value), { weekStartsOn: 1 }) // Monday
);
const lastDayOfWeek = computed(() =>
  endOfWeek(parseISO(currentDate.value), { weekStartsOn: 1 }) // Sunday
);


const dateFormatString = computed(() => {
  const firstDay = firstDayOfWeek.value;
  const lastDay = lastDayOfWeek.value;

  const firstDayFormatted = format(firstDay, 'd MMMM yyyy'); // e.g., "Nov 25"
  const lastDayFormatted = format(lastDay, 'dd MMMM yyyy'); // e.g., "Dec 1, 2024"

  return `${firstDayFormatted} - ${lastDayFormatted}`;
});


const view = ref('this-week')

const quickSelect = [
  { label: 'This week', view: 'this-week' },
  { label: 'Last week', view: 'last-week' },
]

const setView = (newView: string) => {
  view.value = newView;
  const now = new Date();
  switch (view.value) {
    case 'this-week': {
      range.value = {
        start: startOfWeek(now, { weekStartsOn: 1 }), // Week starts on Monday
        end: endOfWeek(now, { weekStartsOn: 1 })     // Week ends on Sunday
      };
      // always pinpoint to day in monday to start of the week
      selectedDate.value = new Date()
      break;
    }
    case 'last-week': {
      const lastWeekStart = startOfWeek(subDays(now, 7), { weekStartsOn: 1 });
      const lastWeekEnd = endOfWeek(lastWeekStart, { weekStartsOn: 1 });
      range.value = {
        start: lastWeekStart,
        end: lastWeekEnd
      };
      // always pinpoint to day in monday to start of the week
      selectedDate.value = lastWeekStart
      break;
    }
  }
};

const formatDateSub = (date: any) => format(date, 'yyyy-MM-dd');

const weekAttributes = computed(() => {
  if (!range.value.start || !range.value.end) return [];

  return [
    {
      key: 'highlighted-week',
      highlight: 'gray',
      dates: {
        start: range.value.start,
        end: range.value.end,
      },
      popover: {
        label: 'Weekly Date Range'
      }
    },
  ];
});
const selectAttribute = ref({ dot: { color: 'orange' }, popover: { label: 'Current Selected Date' } });
const currentDateAttribute = computed(() => {
  return {
    key: 'today',
    highlight: 'green',
    dates: new Date(),
    popover: {
      label: 'Current Date'
    }
  };
});


function discard() {
  taskPriorityStore().current_date = format(firstDayOfWeek.value, 'yyyy-MM-dd')
  selectedDate.value = new Date()
  range.value.start = new Date(format(firstDayOfWeek.value, 'yyyy-MM-dd'))
  range.value.end = new Date(format(lastDayOfWeek.value, 'yyyy-MM-dd'))

  isOpen.value = false;
};
const apply = () => {
  isOpen.value = false;
  emit('applied', selectedDate.value)
};

function setCustomWeekRange(date: Date) {
  if (!date) return;

  const start = startOfWeek(date, { weekStartsOn: 1 }); // Start of the week (Monday)
  const end = endOfWeek(date, { weekStartsOn: 1 });    // End of the week (Sunday)

  range.value = {
    start,
    end,
  };
  props.form.from = formatDateSub(startOfDay(start));
  props.form.to = formatDateSub(endOfDay(end));
}


watch(range, (newRange) => {
  props.form.from = formatDateSub(startOfDay(newRange.start));
  props.form.to = formatDateSub(endOfDay(newRange.end));
}, { immediate: true });


// watcher for onload in model
watch(() => props.form, (newForm) => {
  range.value.start = new Date(newForm.from);
  range.value.end = new Date(newForm.to);
}, { immediate: true, deep: true });

watch(() => currentDate.value, () => {
  range.value.start = new Date(format(firstDayOfWeek.value, 'yyyy-MM-dd'))
  range.value.end = new Date(format(lastDayOfWeek.value, 'yyyy-MM-dd'))
}, { immediate: true, deep: true });


function formattedDate(dateString: any) {
  const date = new Date(dateString);
  return isNaN(date.getTime()) ? '' : format(date, 'MM/dd/yyyy');
}

onMounted(() => {

})

onClickOutside(datepicker, () => {
  isOpen.value = false;
});
</script>


<style lang="scss" scoped>
.vc-highlight {
  background-color: rgba(59, 130, 246, 0.2);
  /* Light blue background */
  color: #1d4ed8;
  /* Blue text color */
  border-radius: 50%;
  /* Optional: Add rounded borders for dates */
}
</style>