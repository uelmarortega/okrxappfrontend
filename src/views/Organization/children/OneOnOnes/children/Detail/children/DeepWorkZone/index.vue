<template>
  <div class="p-4 bg-gray-50 dark:bg-black-900 min-h-full">
    <Header title="Deep Work Zone"
      subtitle="Track your flow state with real-time stats, rank progression, and detailed session insights." />

    <StatsBar :skill-level="stats.skillLevel" :rank="stats.rank" :points="stats.points"
      :current-progress="stats.currentProgress" :max-progress="stats.maxProgress" />

    <SessionFilters @search="handleSearch" @filter-session-type="handleSessionTypeFilter"
      @filter-date="handleDateFilter" />

    <SessionsTable :sessions="filteredSessions" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// relative components
import Header from './components/Header.vue'
import StatsBar from './components/StatsBar.vue'
import SessionFilters from './components/SessionFilters.vue'
import SessionsTable from './components/SessionsTable.vue'

// types
type SegmentType = 'focused' | 'warning' | 'distracted' | 'empty'

interface Segment {
  type: SegmentType
  width: number
}

interface Session {
  id: string | number
  date: Date | string
  sessionType: 'Standard' | 'Drop-in'
  duration: number
  presenceScore: number
  segments?: Segment[]
}

// stats data
const stats = ref({
  skillLevel: 'Proficient',
  rank: '130th',
  points: 21036,
  currentProgress: 225,
  maxProgress: 500
})

// search and filter state
const searchQuery = ref('')
const sessionTypeFilter = ref('')
const dateFilter = ref('')

// mock session data with segments matching the design
const sessions = ref<Session[]>([
  {
    id: 1,
    date: '2025-08-12T15:30:00',
    sessionType: 'Standard',
    duration: 60,
    presenceScore: 89,
    segments: [
      { type: 'warning', width: 25 },
      { type: 'distracted', width: 8 },
      { type: 'focused', width: 47 },
      { type: 'empty', width: 20 }
    ]
  },
  {
    id: 2,
    date: '2025-08-12T15:30:00',
    sessionType: 'Drop-in',
    duration: 120,
    presenceScore: 90,
    segments: [
      { type: 'focused', width: 30 },
      { type: 'warning', width: 15 },
      { type: 'distracted', width: 8 },
      { type: 'focused', width: 32 },
      { type: 'empty', width: 15 }
    ]
  },
  {
    id: 3,
    date: '2025-08-12T15:30:00',
    sessionType: 'Drop-in',
    duration: 80,
    presenceScore: 94,
    segments: [
      { type: 'focused', width: 40 },
      { type: 'warning', width: 12 },
      { type: 'focused', width: 42 },
      { type: 'empty', width: 6 }
    ]
  },
  {
    id: 4,
    date: '2025-08-12T15:30:00',
    sessionType: 'Standard',
    duration: 60,
    presenceScore: 0,
    segments: [
      { type: 'empty', width: 100 }
    ]
  },
  {
    id: 5,
    date: '2025-08-11T10:00:00',
    sessionType: 'Standard',
    duration: 90,
    presenceScore: 76,
    segments: [
      { type: 'focused', width: 35 },
      { type: 'warning', width: 20 },
      { type: 'distracted', width: 12 },
      { type: 'focused', width: 18 },
      { type: 'empty', width: 15 }
    ]
  },
  {
    id: 6,
    date: '2025-08-11T14:00:00',
    sessionType: 'Drop-in',
    duration: 45,
    presenceScore: 82,
    segments: [
      { type: 'focused', width: 50 },
      { type: 'warning', width: 10 },
      { type: 'focused', width: 25 },
      { type: 'empty', width: 15 }
    ]
  },
  {
    id: 7,
    date: '2025-08-10T09:30:00',
    sessionType: 'Standard',
    duration: 120,
    presenceScore: 95,
    segments: [
      { type: 'focused', width: 60 },
      { type: 'warning', width: 8 },
      { type: 'focused', width: 27 },
      { type: 'empty', width: 5 }
    ]
  },
  {
    id: 8,
    date: '2025-08-10T16:00:00',
    sessionType: 'Drop-in',
    duration: 60,
    presenceScore: 68,
    segments: [
      { type: 'focused', width: 25 },
      { type: 'warning', width: 18 },
      { type: 'distracted', width: 15 },
      { type: 'focused', width: 17 },
      { type: 'empty', width: 25 }
    ]
  },
  {
    id: 9,
    date: '2025-08-09T11:00:00',
    sessionType: 'Standard',
    duration: 75,
    presenceScore: 88,
    segments: [
      { type: 'focused', width: 45 },
      { type: 'warning', width: 12 },
      { type: 'distracted', width: 5 },
      { type: 'focused', width: 28 },
      { type: 'empty', width: 10 }
    ]
  },
  {
    id: 10,
    date: '2025-08-09T15:30:00',
    sessionType: 'Drop-in',
    duration: 30,
    presenceScore: 72,
    segments: [
      { type: 'focused', width: 30 },
      { type: 'warning', width: 22 },
      { type: 'distracted', width: 8 },
      { type: 'focused', width: 20 },
      { type: 'empty', width: 20 }
    ]
  },
  {
    id: 11,
    date: '2025-08-08T10:30:00',
    sessionType: 'Standard',
    duration: 90,
    presenceScore: 91,
    segments: [
      { type: 'focused', width: 55 },
      { type: 'warning', width: 10 },
      { type: 'focused', width: 28 },
      { type: 'empty', width: 7 }
    ]
  },
  {
    id: 12,
    date: '2025-08-08T14:00:00',
    sessionType: 'Drop-in',
    duration: 60,
    presenceScore: 55,
    segments: [
      { type: 'focused', width: 20 },
      { type: 'warning', width: 15 },
      { type: 'distracted', width: 18 },
      { type: 'focused', width: 12 },
      { type: 'empty', width: 35 }
    ]
  },
  {
    id: 13,
    date: '2025-08-07T09:00:00',
    sessionType: 'Standard',
    duration: 120,
    presenceScore: 97,
    segments: [
      { type: 'focused', width: 70 },
      { type: 'warning', width: 5 },
      { type: 'focused', width: 22 },
      { type: 'empty', width: 3 }
    ]
  },
  {
    id: 14,
    date: '2025-08-07T16:30:00',
    sessionType: 'Drop-in',
    duration: 45,
    presenceScore: 63,
    segments: [
      { type: 'focused', width: 22 },
      { type: 'warning', width: 20 },
      { type: 'distracted', width: 12 },
      { type: 'focused', width: 16 },
      { type: 'empty', width: 30 }
    ]
  }
])

// filtered sessions
const filteredSessions = computed(() => {
  let result = sessions.value

  // filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(session =>
      session.sessionType.toLowerCase().includes(query) ||
      session.duration.toString().includes(query)
    )
  }

  // filter by session type
  if (sessionTypeFilter.value) {
    result = result.filter(session =>
      session.sessionType.toLowerCase() === sessionTypeFilter.value.toLowerCase()
    )
  }

  return result
})

// event handlers
const handleSearch = (query: string) => {
  searchQuery.value = query
}

const handleSessionTypeFilter = (type: string) => {
  sessionTypeFilter.value = type
}

const handleDateFilter = (date: string) => {
  dateFilter.value = date
  // TODO: Implement date filtering logic based on date range
}
</script>
