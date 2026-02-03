<template>
  <div class="flex items-center gap-3">
    <div class="flex-1 h-5 rounded-full overflow-hidden relative bg-gray-200 dark:bg-gray-600">
      <!-- Colored Segments (based on duration) -->
      <div class="absolute inset-0 flex h-full">
        <div v-for="(segment, index) in normalizedSegments" :key="index" :class="[
          'h-full transition-all duration-300',
          getSegmentColor(segment.type)
        ]" :style="{ width: `${segment.width}%` }" />
      </div>

      <!-- 10 Dots (placeholders) -->
      <div class="absolute inset-0 flex items-center justify-between px-2">
        <div v-for="n in 10" :key="n" class="w-1 h-1 rounded-full bg-white/50" />
      </div>
    </div>

    <!-- Score Percentage -->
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

// Generate segments based on score or use provided segments
const normalizedSegments = computed<Segment[]>(() => {
  // If segments are provided, use them
  if (props.segments && props.segments.length > 0) {
    return props.segments
  }

  // Auto-generate segments based on score
  const score = props.score
  const result: Segment[] = []

  if (score === 0) {
    return [{ type: 'empty', width: 100 }]
  }

  // Create a pattern based on score
  // Mostly focused, some warning, small distracted
  const focusedWidth = score * 0.7
  const warningWidth = Math.min(15, score * 0.15)
  const distractedWidth = Math.min(8, score * 0.08)
  const emptyWidth = 100 - focusedWidth - warningWidth - distractedWidth

  // Split focused into two parts for visual variety
  if (focusedWidth > 0) {
    result.push({ type: 'focused', width: focusedWidth * 0.4 })
  }
  if (warningWidth > 0) {
    result.push({ type: 'warning', width: warningWidth })
  }
  if (distractedWidth > 0) {
    result.push({ type: 'distracted', width: distractedWidth })
  }
  if (focusedWidth > 0) {
    result.push({ type: 'focused', width: focusedWidth * 0.6 })
  }
  if (emptyWidth > 0) {
    result.push({ type: 'empty', width: emptyWidth })
  }

  return result
})

const getSegmentColor = (type: SegmentType): string => {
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

const getScoreBgColor = (score: number): string => {
  if (score >= 90) return 'bg-purple-600'
  if (score >= 70) return 'bg-purple-600'
  if (score >= 50) return 'bg-orange-500'
  if (score > 0) return 'bg-red-500'
  return 'bg-gray-400'
}
</script>
