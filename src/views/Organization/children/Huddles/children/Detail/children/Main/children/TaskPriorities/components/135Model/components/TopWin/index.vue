<template>
  <div v-if="(isDatePassed && topWin) || isEditable" class="px-3">
    <div class="font-medium text-gray-600 mb-3 dark:text-white">
      Top Wins
    </div>
    <div :class="[
      'relative flex flex-col bg-white border rounded dark:bg-black-600 dark:border-gray-600',
      { 'border-primary dark:border-white': isFocused }
    ]">
      <div v-if="!isLoading" class="grow">
        <div v-if="topWin && !isEditable" class="min-h-[200px]">
          <PerfectScrollbar id="calendar-scrollbar" class="w-full h-full flex flex-col !absolute">
            <div v-html="form.win" class="px-3 py-2 dark:text-white"></div>
          </PerfectScrollbar>
        </div>
        <RichTextEditor ref="richTextEditor" v-else-if="topWin && isEditable" :debounce="1000" @change="handleUpdated"
          @blur="handleBlur" @focus="handleFocus" autoScroll applyMaxWidth v-model="form.win" class="h-[200px] dark:bg-black-600 dark:text-white"
          :class="{ 'cursor-progress': form.busy, '!fixed !h-full w-full left-0 top-0 bg-white z-[100]': isEditorExpanded }"
          :disableToolbarCode="!isEditorExpanded" :disableToolbarStrike="!isEditorExpanded"
          :disableToolbarUnderline="!isEditorExpanded" :disableToolbarLink="!isEditorExpanded"
          :is-show-busy-text="false">
          <template #appendToolbar>
            <div class="ml-auto flex items-center font-bold text-gray-600">
              <div class="mr-5" v-if="isEditorExpanded">
                <div v-if="huddle?.task_frequency === 'daily'">
                  {{ useDateFormatter().formatDate(date) }}
                </div>
                <div v-else>
                  {{ formattedWeekRange }}
                </div>
              </div>
              <button class="outline-none pr-3" @click="expand"
                v-tippy="{ content: isEditorExpanded ? `Minimize Content <span class='bg-black px-1'>esc</span>` : 'Expand Content' }">
                <Fa v-if="!isEditorExpanded" :icon="['fal', 'expand']" />
                <Fa v-else :icon="['fal', 'close']" style="font-size: 25px;" />
              </button>
            </div>
          </template>
        </RichTextEditor>
        <div class="h-[80px]" v-else>
          <div class="absolute-center">
            <Button @click="create" size="md" class="rounded-md">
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
import { computed, watch, type PropType, ref, nextTick } from 'vue';
import { isToday, parseISO, startOfDay, startOfWeek, format } from 'date-fns';
import { Button } from 'flowbite-vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { useRoute } from 'vue-router'

// stores
import { topWinStore } from '@/stores/huddle/top_win';
import { huddleStore } from '@/stores/huddle/huddle'
import { sessionStore } from '@/stores/session/session';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

//types
import type { HuddleUser } from '@/types/Huddle/HuddleUser';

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
  huddleId: {
    type: Number
  }
})

// state
const route = useRoute()
const isFocused = ref(false);
const isLoading = ref(false)
const form = ref(new Form({
  user_id: null,
  winable_id: null,
  winable_type: null,
  win_date: null,
  win: null,
}))

const richTextEditor = ref<InstanceType<typeof RichTextEditor>>()
const handleFocus = () => {
  isFocused.value = true;
};
const handleBlur = () => {
  isFocused.value = false;
};

const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == route.params.huddle_id || i.huddle_id == props.huddleId)
)

const isEditorExpanded = computed(() => sessionStore().meta?.expanded_win == huddle.value?.huddle_id)

const topWin = computed(() => {
  const storeEntries = topWinStore().entries;

  if (huddle.value?.task_frequency === 'daily') {
    return storeEntries.find(
      i =>
        i.winable_id === props.huddleUser.huddle_id &&
        i.user_id === props.huddleUser.user_id &&
        i.win_date === props.date
    );
  }

  if (huddle.value?.task_frequency === 'weekly') {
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
  if (huddle.value?.task_frequency === 'daily') {
    return isToday(parseISO(props.date));  // Check if it's today for daily frequency
  }

  if (huddle.value?.task_frequency === 'weekly') {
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

  if (huddle.value?.task_frequency === 'daily') {
    return startOfDay(today).getTime() > parsedDate.getTime();
  }

  // For non-daily task frequencies, check if the date is before the start of this week
  const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });
  return parseISO(props.firstDateInWeek) < startOfThisWeek;
});

const formattedWeekRange = computed(() => {
  const firstDay = parseISO(props.firstDateInWeek);
  const lastDay = parseISO(props.lastDateInWeek);

  const firstDayFormatted = format(firstDay, 'dd MMMM'); // e.g., "Nov 25"
  const lastDayFormatted = format(lastDay, 'dd MMMM, yyyy'); // e.g., "Dec 1, 2024"

  return `${firstDayFormatted} - ${lastDayFormatted}`;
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

function expand() {

  if (!isEditorExpanded.value) {
    sessionStore().setMeta({ expanded_win: huddle.value?.huddle_id })
  } else {
    sessionStore().setMeta({ expanded_win: null })
  }

  nextTick(() => {
    richTextEditor.value?.focus(true)
  })
}

function minimize(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    sessionStore().setMeta({ expanded_win: null })
    window.removeEventListener('keydown', minimize)
  }
}

watch(() => [props.date, props.huddleUser], () => {
  isLoading.value = true

  const dateRange = huddle.value?.task_frequency === 'weekly'
    ? { win_date_range: JSON.stringify({ from: props.firstDateInWeek, to: props.lastDateInWeek }) }
    : {};

  topWinStore().get({
    params: {
      user_id: props.huddleUser.user_id,
      winable_id: props.huddleUser.huddle_id,
      ...(huddle.value?.task_frequency === 'daily' && { win_date: props.date }),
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

watch(() => isEditorExpanded.value, () => {
  if (isEditorExpanded.value) {
    // add esc key listener
    window.addEventListener('keydown', minimize)
  }
}, { immediate: true })

</script>