<template>
  <div class="bg-white dark:bg-black-700 rounded-lg shadow-sm overflow-hidden">
    <!-- Header Table -->
    <table class="table-fixed w-full">
      <thead>
        <tr class="bg-gray-50 dark:bg-black-800">
          <th
            class="w-[20%] px-6 py-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
            Session Date
          </th>
          <th
            class="w-[15%] px-6 py-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
            Session Type
          </th>
          <th
            class="w-[15%] px-6 py-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
            Duration
          </th>
          <th
            class="w-[45%] px-6 py-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
            Presence Score Map
          </th>
        </tr>
      </thead>
    </table>

    <!-- Scrollable Body with PerfectScrollbar -->
    <PerfectScrollbar class="w-full h-[400px]">
      <table class="table-fixed w-full">
        <tbody>
          <tr v-for="session in sessions" :key="session.id"
            class="border-b border-gray-100 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-black-600 transition-colors">
            <td class="w-[20%] px-6 py-4 whitespace-nowrap">
              <span class="text-sm font-medium text-gray-800 dark:text-gray-200">
                {{ formatDate(session.date) }}
              </span>
            </td>
            <td class="w-[15%] px-6 py-4 whitespace-nowrap">
              <span class="text-sm font-medium text-gray-800 dark:text-gray-200">
                {{ session.sessionType }}
              </span>
            </td>
            <td class="w-[15%] px-6 py-4 whitespace-nowrap">
              <span class="text-sm font-medium text-gray-800 dark:text-gray-200">
                {{ session.duration }} mins
              </span>
            </td>
            <td class="w-[45%] px-6 py-4">
              <PresenceScoreBar :score="session.presenceScore" :segments="session.segments" />
            </td>
          </tr>

          <!-- Empty State -->
          <tr v-if="sessions.length === 0">
            <td colspan="4" class="px-6 py-12 text-center">
              <div class="flex flex-col items-center">
                <svg class="w-12 h-12 text-gray-300 dark:text-gray-600 mb-3" fill="none" stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p class="text-gray-500 dark:text-gray-400 text-sm">No sessions found</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </PerfectScrollbar>
  </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns'
import PresenceScoreBar from './PresenceScoreBar.vue'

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

defineProps({
  sessions: {
    type: Array as () => Session[],
    default: () => []
  }
})

const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  return format(d, 'MMM dd, yyyy - hh:mma').toLowerCase().replace(/(\d{2}:\d{2})([ap]m)/, '$1$2')
}
</script>
