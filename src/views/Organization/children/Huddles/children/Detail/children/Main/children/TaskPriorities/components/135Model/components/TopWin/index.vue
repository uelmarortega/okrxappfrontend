<template>
  <div v-if="(isDatePassed && topWin) || isEditable" class="px-3">
    <div class="font-medium text-gray-600 mb-3">
      Top Wins
    </div>
    <div :class="[
      'relative flex flex-col bg-white border rounded',
      { 'border-primary': isFocused }
    ]">
      <div v-if="!isLoading" class="grow">
        <RichTextEditor ref="richTextEditor" v-if="topWin" :debounce="1000" @change="handleUpdated" @blur="handleBlur"
          @focus="handleFocus" autoScroll applyMaxWidth v-model="form.win" class="h-[200px]"
          :class="{ 'cursor-progress': form.busy }" disableToolbarCode>
        </RichTextEditor>
        <div class="h-[80px]" v-else>
          <div class="absolute-center">
            <Button @click="create">
              <Fa :icon="['fal', 'pen']" class="mr-2" />
              Write Wins
            </Button>
          </div>
        </div>
      </div>
      <div v-else class="p-5">
        <LoaderPlaceholder />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm dependencies
import { Button } from 'flowbite-vue';

import { topWinStore } from '@/stores/huddle/top_win';

import type { HuddleUser } from '@/types/Huddle/HuddleUser';
import { isToday, parseISO, startOfDay, startOfWeek } from 'date-fns';
import { computed, watch, type PropType, ref } from 'vue';

// types
import type { Huddle } from '@/types/Huddle/Huddle'


// common components
import RichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

const props = defineProps({
  date: {
    type: String,
    required: true
  },
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  firstDateInWeek: {
    type: String,
    required: true
  },
  lastDateInWeek: {
    type: String,
    required: true
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
})

// state
const isFocused = ref(false);
const isLoading = ref(false)
const form = ref(new Form({
  user_id: null,
  winable_id: null,
  winable_type: null,
  win_date: null,
  win: null,
}))

const handleFocus = () => {
  isFocused.value = true;
};
const handleBlur = () => {
  isFocused.value = false;
};


const topWin = computed(() => {
  const storeEntries = topWinStore().entries;

  if (props.huddle.task_frequency === 'daily') {
    return storeEntries.find(
      i =>
        i.winable_id === props.huddleUser.huddle_id &&
        i.user_id === props.huddleUser.user_id &&
        i.win_date === props.date
    );
  }

  if (props.huddle.task_frequency === 'weekly') {
    return storeEntries.find(
      i =>
        i.winable_id === props.huddleUser.huddle_id &&
        i.user_id === props.huddleUser.user_id &&
        i.win_date >= props.firstDateInWeek &&
        i.win_date <= props.lastDateInWeek
    );
  }
  return null;
})


const isEditable = computed(() => {
  if (props.huddle.task_frequency === 'daily') {
    return isToday(parseISO(props.date));  // Check if it's today for daily frequency
  }

  if (props.huddle.task_frequency === 'weekly') {
    const startOfWeekDate = parseISO(props.firstDateInWeek);
    const endOfWeekDate = parseISO(props.lastDateInWeek);
    const currentDate = new Date();

    // Check if the current date is within the range of this week's start and end date
    return currentDate >= startOfWeekDate && currentDate <= endOfWeekDate;
  }

  return false;  // Default to false if task_frequency is neither daily nor weekly
});

const isDatePassed = computed(() => {
  const parsedDate = parseISO(props.date);
  const today = new Date();

  if (props.huddle.task_frequency === 'daily') {
    return startOfDay(today).getTime() > parsedDate.getTime();
  }

  // For non-daily task frequencies, check if the date is before the start of this week
  const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });
  return parseISO(props.firstDateInWeek) < startOfThisWeek;
});

function handleUpdated() {
  if (topWin.value) {
    delete form.value.winable_type
    delete form.value.winable_id
    delete form.value.win_date
    delete form.value.user_id
    topWinStore().patch(topWin.value?.win_id, form.value, null, true)
  }
}
function create() {
  form.value.winable_type = 'huddle'
  form.value.winable_id = props.huddleUser.huddle_id
  form.value.win = '<p></p>'
  form.value.win_date = props.date
  form.value.user_id = props.huddleUser.user_id
  topWinStore().post(form.value)
}

watch(() => [props.date, props.huddleUser], () => {
  isLoading.value = true

  const dateRange = props.huddle.task_frequency === 'weekly'
    ? { win_date_range: JSON.stringify({ from: props.firstDateInWeek, to: props.lastDateInWeek }) }
    : {};

  topWinStore().get({
    params: {
      user_id: props.huddleUser.user_id,
      winable_id: props.huddleUser.huddle_id,
      ...(props.huddle.task_frequency === 'daily' && { win_date: props.date }),
      ...dateRange
    },
    use_fetch_history: true
  })
    .then(() => isLoading.value = false)
}, { immediate: true })


watch(() => [topWin.value, topWin.value?.win], () => {
  if (topWin.value) {
    form.value.win = topWin.value.win
  } else {
    form.value.reset()
  }
}, { immediate: true })

</script>