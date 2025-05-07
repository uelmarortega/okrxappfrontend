<template>
  <div v-if="(isDatePassed && wordBarometer) || isEditable" class="px-3">
    <div class="bg-white rounded border dark:border-gray-600 dark:bg-black-600">
      <div class="border-b relative dark:border-b-gray-600">
        <div v-if="!isLoading" class="absolute left-[10px] top-[10px] text-thin z-10 dark:text-white">
          <Fa class="mr-2 relative z-20 text-primary dark:text-white"
            v-tippy="'Can be any word that can conveys a positive or negative emotion. Example could be Relieved, Nervousness, Happiness, Gratitude, Accomplishment or Progress.'"
            :icon="['fal', 'info-circle']" />
          Release Word
        </div>
        <input :disabled="form.busy || isDatePassed" :class="{ 'cursor-progress': form.busy }"
          v-model="form.release_word" @change="submit" class="relative font-bold
      rounded-b-none pl-[140px] p-2 bg-transparent border-0 
      border-gray-300 text-gray-900 text-sm rounded z-10
      focus:ring-blue-300 block w-full dark:text-white" type="text">

        <div v-if="isLoading"
          class="absolute-center animate-pulse h-7 bg-gray-200 rounded-full dark:bg-gray-700 w-[95%] mb-2.5 z-10"></div>
      </div>
      <div class="relative">
        <div v-if="!isLoading" class="absolute left-[10px] top-[10px] text-thin z-10 dark:text-white">
          <Fa class="mr-2 relative z-20 text-primary dark:text-white"
            v-tippy="'Can be any word that can conveys a positive emotion. Example could be Focus, Excitement, Joyful, Empowered, Inspired or Enthusiastic.'"
            :icon="['fal', 'info-circle']" />
          Power Word
        </div>
        <input :disabled="form.busy || isDatePassed" :class="{ 'cursor-progress': form.busy }" v-model="form.power_word"
          @change="submit" class="relative font-bold
      rounded-t-none pl-[140px] p-2 bg-transparent border-0 
      border-gray-300 text-gray-900 text-sm rounded z-10
      focus:ring-blue-300 block w-full dark:text-white" type="text">
        <div v-if="isLoading"
          class="absolute-center animate-pulse h-7 bg-gray-200 rounded-full dark:bg-gray-700 w-[95%] mb-2.5 z-10"></div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, ref } from 'vue';
import { isToday, parseISO, startOfDay, startOfWeek } from 'date-fns';
import { useRoute } from 'vue-router'

// stores
import { wordBarometerStore } from '@/stores/huddle/word_barometer';
import { huddleStore } from '@/stores/huddle/huddle'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser';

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
  },
  lastDateInWeek: {
    type: String,
  },
  huddleId: {
    type: Number
  }
})

// state
const isLoading = ref(false)
const route = useRoute()
const form = ref(new Form({
  user_id: null,
  huddle_id: null,
  release_word: null,
  power_word: null,
  huddle_date: null,
}))

// computed
// const wordBarometer = computed(() => wordBarometerStore().entries.find(i => i.huddle_id === props.huddleUser.huddle_id && i.user_id === props.huddleUser.user_id && i.huddle_date === props.date))
// const isDatePassed = computed(() => startOfDay(new Date).getTime() > parseISO(props.date).getTime())
const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == route.params.huddle_id || i.huddle_id == props.huddleId)
)
const wordBarometer = computed(() => {
  const storeEntries = wordBarometerStore().entries;

  if (huddle.value?.task_frequency === 'daily') {
    return storeEntries.find(
      i =>
        i.huddle_id === props.huddleUser.huddle_id &&
        i.user_id === props.huddleUser.user_id &&
        i.huddle_date === props.date
    );
  }

  if (huddle.value?.task_frequency === 'weekly') {
    return storeEntries.find(
      i =>
        i.huddle_id === props.huddleUser.huddle_id &&
        i.user_id === props.huddleUser.user_id &&
        // @ts-ignore
        i.huddle_date >= props.firstDateInWeek &&
        // @ts-ignore
        i.huddle_date <= props.lastDateInWeek
    );
  }

  return null;
})
// const isEditable = computed(() => isToday(parseISO(props.date)))

const isEditable = computed(() => {
  if (huddle.value?.task_frequency === 'daily') {
    return isToday(parseISO(props.date));  // Check if it's today for daily frequency
  }

  if (huddle.value?.task_frequency === 'weekly') {
    // @ts-ignore
    const startOfWeekDate = parseISO(props.firstDateInWeek);
    // @ts-ignore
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

  if (huddle.value?.task_frequency === 'daily') {
    return startOfDay(today).getTime() > parsedDate.getTime();
  }

  // For non-daily task frequencies, check if the date is before the start of this week
  const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });
  // @ts-ignore
  return parseISO(props.firstDateInWeek) < startOfThisWeek;
});

// functions
function submit() {
  if (wordBarometer.value) {
    // remove huddle_id and user_id
    delete form.value.user_id
    delete form.value.huddle_id
    delete form.value.huddle_date
    wordBarometerStore().patch(wordBarometer.value.word_barometer_id, form.value, null, true)
  } else {
    form.value.huddle_id = props.huddleUser.huddle_id
    form.value.user_id = props.huddleUser.user_id
    form.value.huddle_date = props.date
    wordBarometerStore().post(form.value)
  }
}

watch(() => [props.date, props.huddleUser], () => {
  isLoading.value = true

  const dateRange = huddle.value?.task_frequency === 'weekly'
    ? { huddle_date_range: JSON.stringify({ from: props.firstDateInWeek, to: props.lastDateInWeek }) }
    : {};

  wordBarometerStore().get({
    params: {
      user_id: props.huddleUser.user_id,
      huddle_id: props.huddleUser.huddle_id,
      ...(huddle.value?.task_frequency === 'daily' && { huddle_date: props.date }),
      ...dateRange
    },
    use_fetch_history: true
  })
    .then(() => isLoading.value = false)
}, { immediate: true })


watch(() => [wordBarometer.value, wordBarometer.value?.release_word, wordBarometer.value?.power_word], () => {
  if (wordBarometer.value) {
    form.value.release_word = wordBarometer.value.release_word
    form.value.power_word = wordBarometer.value.power_word
  } else {
    form.value.reset()
  }
}, { immediate: true })
</script>