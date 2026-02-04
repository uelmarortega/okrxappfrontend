<template>
  <div class="p-4 bg-gray-50 dark:bg-black-900 min-h-full">
    <Header />

    <StatsBar :skill_level="stats.skill_level" :rank="stats.rank" :points="stats.points"
      :current_progress="stats.current_progress" :max_progress="stats.max_progress" />

    <SessionFilters @search="handleSearch" @filter-session-type="handleSessionTypeFilter"
      @filter-date="handleDateFilter" />

    <SessionsTable :sessions="filtered_sessions" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// relative components
import Header from './components/Header.vue'
import StatsBar from './components/StatsBar.vue'
import SessionFilters from './components/SessionFilters.vue'
import SessionsTable from './components/SessionsTable.vue'

type SegmentType = 'focused' | 'warning' | 'distracted' | 'empty'

interface Segment {
  type: SegmentType
  width: number
}

interface Session {
  id: string | number
  date: Date | string
  session_type: 'Standard' | 'Drop-in'
  duration: number
  presence_score: number
  segments?: Segment[]
}

const stats = ref({
  skill_level: 'Proficient',
  rank: '130th',
  points: 21036,
  current_progress: 225,
  max_progress: 500
})

const search_query = ref('')
const session_type_filter = ref('')
const date_filter = ref('')

const sessions = ref<Session[]>([
  {
    id: 1,
    date: '2025-08-12T15:30:00',
    session_type: 'Standard',
    duration: 60,
    presence_score: 89,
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
    session_type: 'Drop-in',
    duration: 120,
    presence_score: 90,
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
    session_type: 'Drop-in',
    duration: 80,
    presence_score: 94,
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
    session_type: 'Standard',
    duration: 60,
    presence_score: 0,
    segments: [
      { type: 'empty', width: 100 }
    ]
  },
  {
    id: 5,
    date: '2025-08-11T10:00:00',
    session_type: 'Standard',
    duration: 90,
    presence_score: 76,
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
    session_type: 'Drop-in',
    duration: 45,
    presence_score: 82,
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
    session_type: 'Standard',
    duration: 120,
    presence_score: 95,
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
    session_type: 'Drop-in',
    duration: 60,
    presence_score: 68,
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
    session_type: 'Standard',
    duration: 75,
    presence_score: 88,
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
    session_type: 'Drop-in',
    duration: 30,
    presence_score: 72,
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
    session_type: 'Standard',
    duration: 90,
    presence_score: 91,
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
    session_type: 'Drop-in',
    duration: 60,
    presence_score: 55,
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
    session_type: 'Standard',
    duration: 120,
    presence_score: 97,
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
    session_type: 'Drop-in',
    duration: 45,
    presence_score: 63,
    segments: [
      { type: 'focused', width: 22 },
      { type: 'warning', width: 20 },
      { type: 'distracted', width: 12 },
      { type: 'focused', width: 16 },
      { type: 'empty', width: 30 }
    ]
  }
])

const filtered_sessions = computed(() => {
  let result = sessions.value

  if (search_query.value) {
    const query = search_query.value.toLowerCase()
    result = result.filter(session =>
      session.session_type.toLowerCase().includes(query) ||
      session.duration.toString().includes(query)
    )
  }

  if (session_type_filter.value) {
    result = result.filter(session =>
      session.session_type.toLowerCase() === session_type_filter.value.toLowerCase()
    )
  }

  return result
})

function handleSearch(query: string) {
  search_query.value = query
}

function handleSessionTypeFilter(type: string) {
  session_type_filter.value = type
}

function handleDateFilter(date: string) {
  date_filter.value = date
}
</script>
