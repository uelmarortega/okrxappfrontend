import { computed } from 'vue'
import { authStore } from '@/stores/auth'
import usePermission from '@/composables/usePermission'
import {
  helpCategories,
  searchArticles,
  type HelpArticle,
  type HelpCategory
} from '@/views/Organization/children/HelpGuide/data/helpArticles'

function isArticleAccessible(article: HelpArticle): boolean {
  if (article.goTeamOnly && !authStore().isCurrentOrganizationGoTeam) {
    return false
  }

  if (article.requiredPermission) {
    const { hasPermission } = usePermission()
    if (!hasPermission(article.requiredPermission)) {
      return false
    }
  }

  return true
}

export default function useHelpArticles() {
  const filteredCategories = computed<HelpCategory[]>(() => {
    return helpCategories
      .map((category) => ({
        ...category,
        articles: category.articles.filter(isArticleAccessible)
      }))
      .filter((category) => category.articles.length > 0)
  })

  function filteredSearchArticles(query: string): HelpArticle[] {
    return searchArticles(query).filter(isArticleAccessible)
  }

  function findAccessibleArticle(slug: string): HelpArticle | undefined {
    for (const category of filteredCategories.value) {
      const found = category.articles.find((a) => a.slug === slug)
      if (found) return found
    }
    return undefined
  }

  function getAccessibleDefaultSlug(): string {
    return filteredCategories.value[0]?.articles[0]?.slug ?? 'dashboard'
  }

  return {
    filteredCategories,
    filteredSearchArticles,
    findAccessibleArticle,
    getAccessibleDefaultSlug
  }
}
