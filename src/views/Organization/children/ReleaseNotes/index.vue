<template>
  <div class="box-border flex h-full min-h-0 w-full flex-col">
    <!-- Page header -->
    <div
      class="mx-auto flex w-full max-w-7xl shrink-0 flex-col gap-4 border-b border-gray-200 pb-5 pt-6 sm:flex-row sm:items-end sm:justify-between dark:border-gray-700"
    >
      <div class="space-y-1">
        <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-black-400">Release Notes</h1>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          AI-generated summaries of the latest product updates and improvements.
        </p>
      </div>
    </div>

    <!-- Loading skeleton -->
    <div v-if="isLoading" class="animate-pulse space-x-4 mx-auto mt-6 flex w-full max-w-7xl gap-6">
      <div class="flex-1 p-3">
        <div class="space-y-3">
          <div class="h-2 bg-slate-300 rounded dark:bg-gray-700"></div>
          <div class="grid grid-cols-3 gap-4">
            <div class="h-2 bg-slate-300 rounded col-span-2 dark:bg-gray-700"></div>
            <div class="h-2 bg-slate-200 rounded col-span-1 dark:bg-gray-700"></div>
          </div>
          <div class="h-2 bg-slate-300 rounded dark:bg-gray-700"></div>
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else-if="!entries.length" class="mx-auto mt-20 flex w-full max-w-7xl flex-col items-center gap-3 text-center">
      <Fa :icon="['fal', 'file-alt']" class="text-4xl text-gray-300" />
      <p class="text-sm text-gray-500 dark:text-gray-400">No release notes available yet.</p>
    </div>

    <!-- Main layout -->
    <div v-else class="mx-auto mt-6 flex min-h-0 w-full max-w-7xl flex-1 gap-6 overflow-hidden">
      <!-- Left panel: list -->
      <div class="w-72 shrink-0 overflow-y-auto" ref="listPanelRef">
        <ul class="space-y-1">
          <li
            v-for="note in entries"
            :key="note.id"
            class="cursor-pointer rounded-lg border px-4 py-3 transition-colors"
            :class="
              selected?.id === note.id
                ? 'border-primary bg-purple-50 dark:border-purple-700 dark:bg-purple-900/20'
                : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-800'
            "
            @click="selected = note"
          >
            <div class="flex items-center gap-2">
              <span
                class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold"
                :class="
                  selected?.id === note.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                "
              >
                {{ note.version ?? 'N/A' }}
              </span>
            </div>
            <p class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">{{ note.date }}</p>
          </li>
        </ul>

        <!-- Infinite scroll sentinel -->
        <div ref="sentinelRef" class="py-2 flex justify-center">
          <Fa v-if="isLoadingMore" :icon="['fal', 'spinner-third']" class="animate-spin text-gray-400" />
        </div>
      </div>

      <!-- Right panel: markdown detail -->
      <div class="min-h-0 flex-1 overflow-y-auto pb-10">
        <div v-if="selected" class="rounded-xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <VueMarkdown class="release-prose" :source="selected.content" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, onUnmounted, ref } from 'vue'
import VueMarkdown from 'vue-markdown-render'

// stores
import { releaseNoteStore } from '@/stores/release_note/release_note'

// types
import type { ReleaseNote } from '@/types/ReleaseNote/ReleaseNote'

const store = releaseNoteStore()

const isLoading = ref(false)
const isLoadingMore = ref(false)
const selected = ref<ReleaseNote | null>(null)
const currentPage = ref(1)
const lastPage = ref(1)
const PER_PAGE = 15

const listPanelRef = ref<HTMLElement | null>(null)
const sentinelRef = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null

const entries = computed(() => store.entries)

const hasMorePages = computed(() => currentPage.value < lastPage.value)

async function fetchPage(page: number) {
  const data = await store.get({ params: { page, per_page: PER_PAGE } })
  currentPage.value = data.meta?.current_page ?? page
  lastPage.value = data.meta?.last_page ?? page
}

function setupObserver() {
  if (!sentinelRef.value) return

  observer = new IntersectionObserver(
    async ([entry]) => {
      if (entry.isIntersecting && hasMorePages.value && !isLoadingMore.value) {
        isLoadingMore.value = true
        await fetchPage(currentPage.value + 1)
        isLoadingMore.value = false
      }
    },
    { root: listPanelRef.value, threshold: 0.1 }
  )

  observer.observe(sentinelRef.value)
}

onMounted(async () => {
  isLoading.value = true
  await fetchPage(1)
  isLoading.value = false

  if (entries.value.length) {
    selected.value = entries.value[0]
  }

  setupObserver()
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<style scoped>
.release-prose :deep(h1),
.release-prose :deep(h2),
.release-prose :deep(h3),
.release-prose :deep(h4),
.release-prose :deep(h5),
.release-prose :deep(h6) {
  font-weight: 700;
  line-height: 1.25;
  margin-top: 1.5em;
  margin-bottom: 0.5em;
  color: inherit;
}

.release-prose :deep(h1) { font-size: 1.75rem; margin-top: 0; }
.release-prose :deep(h2) { font-size: 1.375rem; }
.release-prose :deep(h3) { font-size: 1.125rem; }
.release-prose :deep(h4) { font-size: 1rem; }

.release-prose :deep(p) {
  margin-top: 0;
  margin-bottom: 0.875em;
  line-height: 1.75;
}

.release-prose :deep(ul),
.release-prose :deep(ol) {
  margin-bottom: 1em;
  padding-left: 1.5rem;
}

.release-prose :deep(ul) { list-style-type: disc; }
.release-prose :deep(ol) { list-style-type: decimal; }

.release-prose :deep(li) {
  margin-bottom: 0.35em;
  line-height: 1.65;
}

.release-prose :deep(li > p) {
  margin: 0;
}

.release-prose :deep(a) {
  color: #4d11f6;
  text-decoration: none;
}

.release-prose :deep(a:hover) {
  text-decoration: underline;
}

.release-prose :deep(blockquote) {
  border-left: 3px solid #e5e7eb;
  padding-left: 1rem;
  margin: 1.25em 0;
  color: #6b7280;
  font-style: italic;
}

.release-prose :deep(code) {
  font-size: 0.875em;
  font-family: ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, monospace;
  background-color: #f3f4f6;
  border-radius: 0.25rem;
  padding: 0.15em 0.4em;
}

.release-prose :deep(pre) {
  background-color: #f3f4f6;
  border-radius: 0.5rem;
  padding: 1rem 1.25rem;
  overflow-x: auto;
  margin: 1.25em 0;
}

.release-prose :deep(pre code) {
  background: none;
  padding: 0;
  font-size: 0.85em;
}

.release-prose :deep(hr) {
  border: none;
  border-top: 1px solid #e5e7eb;
  margin: 1.75em 0;
}

.release-prose :deep(strong) { font-weight: 600; }
.release-prose :deep(em) { font-style: italic; }

/* dark mode overrides */
:global(.dark) .release-prose :deep(blockquote) {
  border-left-color: #374151;
  color: #9ca3af;
}

:global(.dark) .release-prose :deep(code),
:global(.dark) .release-prose :deep(pre) {
  background-color: #1f2937;
  color: #e5e7eb;
}

:global(.dark) .release-prose :deep(hr) {
  border-top-color: #374151;
}
</style>
