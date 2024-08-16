<template>
  <div>
    <div class="flex justify-between items-center rounded-t mb-4" v-if="actionableType == Model.Huddle">
      <div class="flex items-center space-x-2">
        <Fa :icon="['fas', 'circle-video']" class="text-md text-gray-700" />
        <h1 class="text-gray-700 text-md font-medium leading-normal">{{ actionableData?.name }}</h1>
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

// enums
import Model from '@/enum/modules/Model';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Huddle } from '@/types/Huddle/Huddle';
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import type { ReportOut } from '@/types/ReportOut/ReportOut';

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
  }
})

onMounted(() => {
  nextTick(() => {
    if (video.value) {
      video.value.src = props.videoUrl
    }
  })
})
</script>