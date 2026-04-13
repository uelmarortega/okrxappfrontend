<template>
  <div class="p-6 max-w-4xl" v-if="article">
    <!-- Header -->
    <div class="mb-6">
      <div class="flex items-center gap-2 mb-1">
        <Fa :icon="['fal', 'book-open']" class="text-gray-700 dark:text-white" />
        <h1 class="text-xl font-semibold text-gray-900 dark:text-white">
          {{ article.title }}
        </h1>
      </div>
      <div v-if="article.routePath" class="text-sm text-gray-700 dark:text-white">
        {{ article.routePath }}
      </div>
    </div>

    <!-- Description -->
    <p class="text-base text-gray-700 dark:text-white mb-6 leading-relaxed">
      {{ article.description }}
    </p>

    <!-- Screenshots -->
    <div v-for="(screenshot, i) in article.screenshots" :key="i" class="mb-6">
      <div
        class="border rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-shadow dark:border-gray-600"
        @click="openLightbox(i)"
      >
        <img
          :src="screenshot.src"
          :alt="screenshot.alt"
          class="w-full h-auto"
          loading="lazy"
          @error="onImageError"
        />
      </div>
      <p v-if="screenshot.caption" class="text-sm text-gray-500 mt-2 dark:text-black-400">
        {{ screenshot.caption }}
      </p>
    </div>

    <!-- Body content -->
    <div
      class="prose prose-sm max-w-none dark:prose-invert prose-headings:text-gray-800 prose-headings:font-bold dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-black-400 prose-li:text-gray-700 dark:prose-li:text-black-400 prose-strong:text-gray-800 dark:prose-strong:text-white"
      v-html="article.body"
    />

    <!-- Lightbox -->
    <Teleport to="body">
      <div
        v-if="lightboxIndex !== null"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm"
        @click.self="closeLightbox"
      >
        <button
          class="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 text-gray-900 dark:text-white text-2xl leading-none hover:bg-white/40 transition-colors"
          @click="closeLightbox"
        >
          &times;
        </button>
        <img
          :src="article.screenshots[lightboxIndex].src"
          :alt="article.screenshots[lightboxIndex].alt"
          class="max-w-[90vw] max-h-[90vh] rounded-lg shadow-2xl"
        />
      </div>
    </Teleport>
  </div>

  <!-- Empty state -->
  <div v-else class="flex flex-col items-center justify-center h-full text-gray-500 dark:text-black-400 p-6">
    <Fa :icon="['fal', 'book-open']" class="text-4xl mb-3" />
    <p class="text-base">Select an article from the sidebar to get started.</p>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import useHelpArticles from '@/composables/utils/HelpGuide/useHelpArticles'

const route = useRoute()
const lightboxIndex = ref<number | null>(null)
const { findAccessibleArticle, getAccessibleDefaultSlug } = useHelpArticles()

const article = computed(() => {
  const slug = (route.params.article_slug as string) || getAccessibleDefaultSlug()
  return findAccessibleArticle(slug)
})

function openLightbox(index: number) {
  lightboxIndex.value = index
}

function closeLightbox() {
  lightboxIndex.value = null
}

function onImageError(event: Event) {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && lightboxIndex.value !== null) {
    closeLightbox()
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
})

watch(
  () => route.params.article_slug,
  () => {
    lightboxIndex.value = null
  }
)
</script>
