<template>
  <PerfectScrollbar class="flex-1">
    <div class="p-3">
      <!-- Search results -->
      <template v-if="searchQuery && filteredArticles.length">
        <div class="listed-links">
          <RouterLink
            v-for="article in filteredArticles"
            :key="article.slug"
            v-slot="{ isActive, href, navigate }"
            :to="{ name: 'help_guide.article', params: { article_slug: article.slug } }"
          >
            <a
              :href="href"
              @click="navigate"
              :class="{ 'link-active': isActive }"
              class="rounded link-item flex dark:text-black-400"
            >
              {{ article.title }}
            </a>
          </RouterLink>
        </div>
      </template>

      <!-- Category navigation -->
      <template v-else-if="!searchQuery">
        <div v-for="category in filteredCategories" :key="category.key" class="mb-4">
          <div class="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1 px-2.5 dark:text-white">
            {{ category.label }}
          </div>
          <div class="listed-links">
            <RouterLink
              v-for="article in category.articles"
              :key="article.slug"
              v-slot="{ isActive, href, navigate }"
              :to="{ name: 'help_guide.article', params: { article_slug: article.slug } }"
            >
              <a
                :href="href"
                @click="navigate"
                :class="{ 'link-active': isActive }"
                class="rounded link-item flex dark:text-black-400"
              >
                {{ article.title }}
              </a>
            </RouterLink>
          </div>
        </div>
      </template>

      <!-- No results -->
      <div v-else class="text-sm text-gray-500 px-2.5 py-4 dark:text-black-400">
        No results found.
      </div>
    </div>
  </PerfectScrollbar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import useHelpArticles from '@/composables/utils/HelpGuide/useHelpArticles'
import type { HelpArticle } from '../data/helpArticles'

const props = defineProps<{
  searchQuery: string
}>()

const { filteredCategories, filteredSearchArticles } = useHelpArticles()

const filteredArticles = computed<HelpArticle[]>(() => {
  if (!props.searchQuery) return []
  return filteredSearchArticles(props.searchQuery)
})
</script>
