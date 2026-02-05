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
      getPresenceBgColor(presence)
    ]">
      {{ presence }}%
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue'

type SegmentType = 'focused' | 'warning' | 'distracted' | 'empty'

interface Segment {
  type: SegmentType
  width: number
}

const props = defineProps({
  presence: {
    type: Number,
    required: true,
    validator: (value: number) => value >= 0 && value <= 100
  },
  presence_data: {
    type: Array as PropType<(number | null)[]>,
    default: () => []
  }
})

const normalized_segments = computed<Segment[]>(() => {
  if (props.presence_data && props.presence_data.length > 0) {
    const segments: Segment[] = []
    const segment_width = 100 / props.presence_data.length

    props.presence_data.forEach((value) => {
      let type: SegmentType = 'empty'
      if (value !== null) {
        if (value >= 80) type = 'focused'
        else if (value >= 50) type = 'warning'
        else type = 'distracted'
      }
      segments.push({ type, width: segment_width })
    })

    return segments
  }

  const presence = props.presence
  const result: Segment[] = []

  if (presence === 0) {
    return [{ type: 'empty', width: 100 }]
  }

  const focused_width = presence * 0.7
  const warning_width = Math.min(15, presence * 0.15)
  const distracted_width = Math.min(8, presence * 0.08)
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

function getPresenceBgColor(presence: number): string {
  if (presence >= 90) return 'bg-purple-600'
  if (presence >= 70) return 'bg-purple-600'
  if (presence >= 50) return 'bg-orange-500'
  if (presence > 0) return 'bg-red-500'
  return 'bg-gray-400'
}
</script>
