<template>
  <div class="bg-white dark:bg-black-700 rounded-lg shadow-sm overflow-hidden">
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

    <PerfectScrollbar ref="scrollbar" class="w-full h-[400px]">
      <table class="table-fixed w-full">
        <tbody>
          <template v-if="session_history && session_history.data.length > 0">
            <tr v-for="session in session_history.data" :key="session.id"
              class="border-b border-gray-100 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-black-600 transition-colors">
              <td class="w-[20%] px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {{ session.date }}
                </span>
              </td>
              <td class="w-[15%] px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-medium text-gray-800 dark:text-gray-200 capitalize">
                  {{ session.type }}
                </span>
              </td>
              <td class="w-[15%] px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {{ session.duration }}
                </span>
              </td>
              <td class="w-[45%] px-6 py-4">
                <PresenceScoreBar :presence="session.ffs" :presence_data="session.presence_data" />
              </td>
            </tr>
          </template>

          <tr v-else>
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

          <!-- Loading indicator -->
          <tr v-if="is_loading_more">
            <td colspan="4" class="px-6 py-4 text-center">
              <div class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span class="text-sm text-gray-500 dark:text-gray-400">Loading more...</span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </PerfectScrollbar>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, type PropType } from 'vue'
import { useInfiniteScroll } from '@vueuse/core'
import PresenceScoreBar from './PresenceScoreBar.vue'
import type { DeepWorkZoneSessionHistory } from '@/types/DeepWorkZone/DeepWorkZone'

const props = defineProps({
  session_history: {
    type: Object as PropType<DeepWorkZoneSessionHistory | null>,
    default: null
  },
  is_loading_more: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['load-more'])

const scrollbar = ref<HTMLElement | null>(null)

const meta = computed(() => props.session_history?.meta)
const hasMorePages = computed(() => {
  if (!meta.value) return false
  return meta.value.current_page < meta.value.last_page
})

useInfiniteScroll(
  scrollbar,
  () => {
    if (!props.is_loading_more && hasMorePages.value && meta.value) {
      emit('load-more', meta.value.current_page + 1)
    }
  },
  { distance: 10 }
)
</script>
