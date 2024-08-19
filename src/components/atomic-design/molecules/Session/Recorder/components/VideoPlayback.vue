<template>
  <div>
    <!-- show only in huddle -->
    <div class="flex justify-between items-center rounded-t mb-4"
      v-if="actionableType == Model.Huddle && route.name == 'huddle.main.history' && !isModal">
      <div class="flex items-center space-x-2">
        <Fa :icon="['fas', 'circle-video']" class="text-md text-gray-700" />
        <h1 class="text-gray-700 text-md font-medium leading-normal">{{ actionableData?.name }}</h1>
      </div>
    </div>

    <!-- show only if not in huddle -->
    <div v-if="actionableType != Model.Huddle || isModal" class="mb-4">
      <div class="text-sm text-gray-500">
        Conducted at
      </div>
      <div class="text-sm font-semibold">
        {{ useDateFormatter().formatDate(props.session.started_at, 'h:mm a dd MMMM yyyy') }}
      </div>
    </div>


    <div class="w-full flex flex-col gap-y-4 bg-white rounded-b">
      <video ref="video" controls autoplay class="relative h-full w-full object-scale-down rounded-md" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'

// enums
import Model from '@/enum/modules/Model';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Huddle } from '@/types/Huddle/Huddle';
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import type { ReportOut } from '@/types/ReportOut/ReportOut';
import type { Session } from '@/types/Session/Session'

const video = ref<HTMLVideoElement>()

type ActionableData = OneOnOne | WinWinReport | Huddle | Retrospective | ReportOut


const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  actionableType: {
    type: String,
    required: true
  },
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
  }
})

const route = useRoute()

onMounted(() => {
  nextTick(() => {
    if (video.value) {
      video.value.src = props.videoUrl
    }
  })
})
</script>