<template>
  <div>
    <!-- show only in huddle -->
    <div class="flex justify-between items-center rounded-t mb-4"
      v-if="session.sessionable_type == Model.Huddle && route.name == 'huddle.main.history' && !isModal">
      <div class="flex items-center space-x-2">
        <Fa :icon="['fas', 'circle-video']" class="text-md text-gray-700 dark:text-white" />
        <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">{{ sessionable?.name }}</h1>
      </div>
    </div>

    <!-- show only if not in huddle -->
    <div v-if="session.sessionable_type != Model.Huddle || isModal" class="mb-4">

      <!-- display this section only in insights -->
      <div v-if="route.name == 'one_on_one.ai_powered.insights' || route.name == 'one_on_one.ai_powered.wrap_up'"
        class="mb-5">
        <span class="text-primary font-semibold text-base bg-blue-100 p-1 px-2 rounded dark:text-white">
          {{ useDateFormatter().formatDate(props.session.started_at, "EEEE, dd MMM yyyy | h:mm a") }}
        </span>
      </div>
      <div class="mb-4" v-else>
        <div class="text-sm text-gray-500 dark:text-black-400">Conducted at</div>
        <div class="text-sm font-semibold dark:text-white">
          {{ useDateFormatter().formatDate(props.session.started_at, 'h:mm a dd MMMM yyyy') }}
        </div>
      </div>
    </div>


    <div class="w-full flex flex-col gap-y-4 bg-white rounded-b dark:bg-black-700">
      <video ref="video" controls class="relative h-full w-full object-scale-down rounded-md" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, nextTick, computed, watch } from 'vue'
import { useRoute } from 'vue-router'

// enums
import Model from '@/enum/modules/Model';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// types
import type { Session } from '@/types/Session/Session'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { huddleStore } from '@/stores/huddle/huddle';
import { retrospectiveStore } from '@/stores/retrospective/retrospective';
import { reportOutStore } from '@/stores/report_out/report_out';

const video = ref<HTMLVideoElement>()

const props = defineProps({
  videoUrl: {
    type: String,
    required: true,
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isModal: {
    type: Boolean
  },
  startTime: {
    type: Number,
    default: 0
  }
})

const route = useRoute()

// computed
const sessionable = computed(() => {
  switch (props.session.sessionable_type) {
    case Model.OneOnOne:
      return oneOnOneStore().entries.find(i => i.one_on_one_id == props.session.sessionable_id)
    case Model.WinWinReport:
      return winWinReportStore().entries.find(i => i.win_win_report_id == props.session.sessionable_id)
    case Model.Huddle:
      return huddleStore().entries.find(i => i.huddle_id == props.session.sessionable_id)
    case Model.Retrospective:
      return retrospectiveStore().entries.find(i => i.retrospective_id == props.session.sessionable_id)
    case Model.ReportOut:
      return reportOutStore().entries.find(i => i.report_out_id == props.session.sessionable_id)
  }
  return
})

// Method to handle redirection to specific time
const redirectToStartTime = () => {
  if (video.value && props.startTime > 0) {
    video.value.currentTime = props.startTime
  }
}

function playVideoSource() {
  if (video.value) {
    // Set the start time without changing the src if it's already set
    if (video.value.src !== props.videoUrl) {
      video.value.src = props.videoUrl;
    }

    redirectToStartTime()
  }
}

onMounted(() => {
  nextTick(() => {
    playVideoSource()
  })
})

watch(() => props.startTime, () => {
  nextTick(() => {
    playVideoSource()
  })
}, { immediate: false })
</script>