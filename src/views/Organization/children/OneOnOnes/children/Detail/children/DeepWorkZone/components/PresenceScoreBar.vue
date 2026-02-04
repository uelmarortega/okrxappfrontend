<template>
  <div class="flex items-center gap-3">
    <div class="flex-1 h-5 rounded-full overflow-hidden relative bg-gray-200 dark:bg-gray-600">
      <div class="absolute inset-0 flex h-full">
        <div v-for="(segment, index) in normalized_segments" :key="index" :class="[
          'h-full transition-all duration-300',
          getSegmentColor(segment.type)
        ]" :style="{ width: `${segment.width}%` }" />
      </div>

      <div class="absolute inset-0 flex items-center justify-between px-2">
        <div v-for="n in 10" :key="n" class="w-1 h-1 rounded-full bg-white/50" />
      </div>
    </div>

    <div :class="[
      'px-2 py-1 rounded text-xs font-semibold text-white min-w-[45px] text-center',
      getScoreBgColor(score)
    ]">
      {{ score }}%
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type SegmentType = 'focused' | 'warning' | 'distracted' | 'empty'

interface Segment {
  type: SegmentType
  width: number
}

const props = defineProps({
  score: {
    type: Number,
    required: true,
    validator: (value: number) => value >= 0 && value <= 100
  },
  segments: {
    type: Array as () => Segment[],
    default: null
  }
})

const normalized_segments = computed<Segment[]>(() => {
  if (props.segments && props.segments.length > 0) {
    return props.segments
  }

  const score = props.score
  const result: Segment[] = []

  if (score === 0) {
    return [{ type: 'empty', width: 100 }]
  }

  const focused_width = score * 0.7
  const warning_width = Math.min(15, score * 0.15)
  const distracted_width = Math.min(8, score * 0.08)
  const empty_width = 100 - focused_width - warning_width - distracted_width

  if (focused_width > 0) {
    result.push({ type: 'focused', width: focused_width * 0.4 })
  }
  if (warning_width > 0) {
    result.push({ type: 'warning', width: warning_width })
  }
  if (distracted_width > 0) {
    result.push({ type: 'distracted', width: distracted_width })
  }
  if (focused_width > 0) {
    result.push({ type: 'focused', width: focused_width * 0.6 })
  }
  if (empty_width > 0) {
    result.push({ type: 'empty', width: empty_width })
  }

  return result
})

function getSegmentColor(type: SegmentType): string {
  switch (type) {
    case 'focused':
      return 'bg-purple-600'
    case 'warning':
      return 'bg-orange-400'
    case 'distracted':
      return 'bg-red-500'
    case 'empty':
    default:
      return 'bg-gray-300 dark:bg-gray-500'
  }
}

function getScoreBgColor(score: number): string {
  if (score >= 90) return 'bg-purple-600'
  if (score >= 70) return 'bg-purple-600'
  if (score >= 50) return 'bg-orange-500'
  if (score > 0) return 'bg-red-500'
  return 'bg-gray-400'
}
</script>
