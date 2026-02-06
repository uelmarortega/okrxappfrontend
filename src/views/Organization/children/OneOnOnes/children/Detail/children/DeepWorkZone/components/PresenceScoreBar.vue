<template>
  <div class="flex items-center gap-3">
    <div class="flex-1 h-5 rounded-full overflow-hidden relative bg-gray-200 dark:bg-gray-600">
      <div class="absolute inset-0 flex h-full">
        <div v-for="(segment, index) in merged_segments" :key="index" :class="[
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
      getPresenceBadgeColor(presence)
    ]">
      {{ presence }}%
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue'

/**
 * Segment types based on presence_data values:
 * - focused: High presence (80-100%)
 * - warning: Medium presence (50-79%)
 * - distracted: Low/no presence (0-49%)
 * - inactive: User not present in session (null)
 */
type SegmentType = 'focused' | 'warning' | 'distracted' | 'inactive'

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

/**
 * Determines segment type based on presence_data value
 * - null: User is inactive (not yet joined, already left, or session time not reaching that percentage)
 * - 0: User is active but no presence detected
 * - 1-100: User is active with presence confidence % detected
 */
function getSegmentType(value: number | null): SegmentType {
  if (value === null) return 'inactive'
  if (value >= 80) return 'focused'
  if (value >= 50) return 'warning'
  return 'distracted'
}

/**
 * Merges consecutive segments of the same type for optimized rendering
 */
const merged_segments = computed<Segment[]>(() => {
  const data = props.presence_data

  if (!data || data.length === 0) {
    return [{ type: 'inactive', width: 100 }]
  }

  const segment_width = 100 / data.length
  const segments: Segment[] = []

  let current_type: SegmentType | null = null
  let current_width = 0

  for (const value of data) {
    const type = getSegmentType(value)

    if (type === current_type) {
      current_width += segment_width
    } else {
      if (current_type !== null) {
        segments.push({ type: current_type, width: current_width })
      }
      current_type = type
      current_width = segment_width
    }
  }

  if (current_type !== null) {
    segments.push({ type: current_type, width: current_width })
  }

  return segments
})

function getSegmentColor(type: SegmentType): string {
  switch (type) {
    case 'focused':
      return 'bg-purple-600'
    case 'warning':
      return 'bg-orange-400'
    case 'distracted':
      return 'bg-red-500'
    case 'inactive':
    default:
      return 'bg-gray-300 dark:bg-gray-500'
  }
}

function getPresenceBadgeColor(presence: number): string {
  if (presence >= 80) return 'bg-purple-600'
  if (presence >= 50) return 'bg-orange-500'
  if (presence > 0) return 'bg-red-500'
  return 'bg-gray-400'
}
</script>
