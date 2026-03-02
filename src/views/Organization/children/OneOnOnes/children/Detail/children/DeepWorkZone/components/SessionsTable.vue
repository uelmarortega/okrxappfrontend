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
                <span class="text-base font-medium text-gray-700 dark:text-gray-200">
                  {{ session.date }}
                </span>
              </td>
              <td class="w-[15%] px-6 py-4 whitespace-nowrap">
                <span class="text-base font-medium text-gray-700 dark:text-gray-200 capitalize">
                  {{ session.type }}
                </span>
              </td>
              <td class="w-[15%] px-6 py-4 whitespace-nowrap">
                <span class="text-base font-medium text-gray-700 dark:text-gray-200">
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
        </tbody>
      </table>

      <!-- Sentinel for infinite scroll + Load more button (LinkedIn Learning pattern) -->
      <div
        v-if="session_history?.data?.length && (hasMorePages || is_loading_more)"
        ref="target"
        class="h-14 flex items-center justify-center border-t border-gray-100 dark:border-gray-600"
      >
        <div v-if="is_loading_more" class="text-gray-600 dark:text-gray-400 animate-pulse text-sm">
          Loading more sessions...
        </div>
        <button
          v-else-if="hasMorePages"
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-black-600 border border-gray-300 dark:border-gray-500 rounded-lg hover:bg-gray-50 dark:hover:bg-black-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
          @click="onLoadMoreClick"
        >
          Load more
        </button>
      </div>
    </PerfectScrollbar>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount, type PropType } from 'vue'
import { useInfiniteScroll } from '@vueuse/core'
import { type PerfectScrollbarExpose } from 'vue3-perfect-scrollbar'
import { deepWorkZoneStore } from '@/stores/deepworkzone/deepworkzone'
import PresenceScoreBar from './PresenceScoreBar.vue'
import type { DeepWorkZoneSessionHistory } from '@/types/DeepWorkZone/DeepWorkZone'

const store = deepWorkZoneStore()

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

const scrollbar = ref<PerfectScrollbarExpose | null>(null)
const target = ref<HTMLElement | null>(null)

const meta = computed(() => props.session_history?.meta)
const hasMorePages = computed(() => {
  if (!meta.value) return false
  return meta.value.pagination.current_page < meta.value.pagination.last_page
})

function scrollToTop() {
  nextTick(() => {
    if (scrollbar.value?.ps?.element) {
      scrollbar.value.ps.element.scrollTop = 0
    }
    store.sessionHistoryScrollTop = 0
  })
}

function restoreScroll() {
  const saved = store.sessionHistoryScrollTop
  if (saved <= 0 || !scrollbar.value?.ps?.element) return
  nextTick(() => {
    if (scrollbar.value?.ps?.element) {
      const el = scrollbar.value.ps.element
      el.scrollTop = Math.min(saved, el.scrollHeight - el.offsetHeight)
    }
  })
}

function saveScroll() {
  if (scrollbar.value?.ps?.element) {
    store.sessionHistoryScrollTop = scrollbar.value.ps.element.scrollTop
  }
}

onMounted(() => {
  nextTick(() => {
    if (props.session_history?.data?.length && store.sessionHistoryScrollTop > 0) {
      restoreScroll()
    }
  })
})

watch(
  () => scrollbar.value,
  (el) => {
    if (el && props.session_history?.data?.length && store.sessionHistoryScrollTop > 0) {
      restoreScroll()
    }
  },
  { flush: 'post' }
)

onBeforeUnmount(() => {
  saveScroll()
})

watch(
  () => props.session_history,
  (newHistory) => {
    if (newHistory?.meta?.pagination?.current_page === 1) {
      scrollToTop()
    }
  },
  { deep: true }
)

function loadMore() {
  if (props.is_loading_more || !hasMorePages.value || !meta.value) return
  emit('load-more', meta.value.pagination.current_page + 1)
}

function onLoadMoreClick() {
  loadMore()
}

useInfiniteScroll(
  target,
  () => {
    loadMore()
  },
  { distance: 10 }
)
</script>
