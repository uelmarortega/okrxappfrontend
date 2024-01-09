<template>
  <div v-if="(isDatePassed && wordBarometer) || isEditable" class="px-3">
    <div class="bg-white rounded border">
      <div class="border-b relative">
        <div v-if="!isLoading" class="absolute left-[10px] top-[10px] text-thin">
          <Fa class="mr-2 relative z-20 text-primary"
            v-tippy="'Can be any word that can conveys a positive or negative emotion. Example could be Relieved, Nervousness, Happiness, Gratitude, Accomplishment or Progress.'"
            :icon="['fal', 'info-circle']" />
          Release Word
        </div>
        <input :disabled="form.busy || isDatePassed" :class="{ 'cursor-progress': form.busy }" v-model="form.release_word"
          @change="submit" class="relative font-bold
      rounded-b-none pl-[140px] p-2 bg-transparent border-0 
      border-gray-300 text-gray-900 text-sm rounded z-10
      focus:ring-blue-300 block w-full" type="text">

        <div v-if="isLoading" class="absolute-center animate-pulse h-7 bg-gray-200 rounded-full dark:bg-gray-700 w-[95%] mb-2.5 z-10"></div>
      </div>
      <div class="relative">
        <div v-if="!isLoading" class="absolute left-[10px] top-[10px] text-thin">
          <Fa class="mr-2 relative z-20 text-primary"
            v-tippy="'Can be any word that can conveys a positive emotion. Example could be Focus, Excitement, Joyful, Empowered, Inspired or Enthusiastic.'"
            :icon="['fal', 'info-circle']" />
          Power Word
        </div>
        <input :disabled="form.busy || isDatePassed" :class="{ 'cursor-progress': form.busy }" v-model="form.power_word"
          @change="submit" class="relative font-bold
      rounded-t-none pl-[140px] p-2 bg-transparent border-0 
      border-gray-300 text-gray-900 text-sm rounded z-10
      focus:ring-blue-300 block w-full" type="text">
        <div v-if="isLoading" class="absolute-center animate-pulse h-7 bg-gray-200 rounded-full dark:bg-gray-700 w-[95%] mb-2.5 z-10"></div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { wordBarometerStore } from '@/stores/huddle/word_barometer';
import type { HuddleUser } from '@/types/Huddle/HuddleUser';
import { isToday, parseISO, startOfDay } from 'date-fns';
import { computed, watch, type PropType, ref } from 'vue';

const props = defineProps({
  date: {
    type: String,
    required: true
  },
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  }
})

// state
const isLoading = ref(false)
const form = ref(new Form({
  user_id: null,
  huddle_id: null,
  release_word: null,
  power_word: null,
  huddle_date: null,
}))

// computed
const wordBarometer = computed(() => wordBarometerStore().entries.find(i => i.huddle_id === props.huddleUser.huddle_id && i.user_id === props.huddleUser.user_id && i.huddle_date === props.date))
const isDatePassed = computed(() => startOfDay(new Date).getTime() > parseISO(props.date).getTime())
const isEditable = computed(() => isToday(parseISO(props.date)))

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
  wordBarometerStore().get({
    params: {
      user_id: props.huddleUser.user_id,
      huddle_id: props.huddleUser.huddle_id,
      huddle_date: props.date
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