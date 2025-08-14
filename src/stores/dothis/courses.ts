import axios from 'axios'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const coursesStore = defineStore('courses', () => {
  const courses = ref<Course[]>([])
  const stats = ref<Stats>({ enrolled: 0, completed: 0, in_progress: 0 })
  const isLoading = ref(false)
  const hasMore = ref(true)
  const currentPage = ref(1)

  async function fetchCourses(
    params: {
      per_page?: number
      page?: number
      additionalParams?: Record<string, string | number | boolean>
    } = {}
  ) {
    if (!hasMore.value && params.page !== 1) return

    isLoading.value = true
    try {
      const { per_page = 15, page = 1, additionalParams = {} } = params

      // Build query parameters
      const queryParams = new URLSearchParams()
      queryParams.append('per_page', per_page.toString())
      queryParams.append('page', page.toString())
      queryParams.append('sort_order', 'desc')
      queryParams.append('linkedin_only', 'true')
      queryParams.append('enrollment_status', 'enrolled')

      // Add additional parameters
      Object.entries(additionalParams).forEach(([key, value]) => {
        queryParams.append(key, value.toString())
      })

      // Add load[] parameters
      ;['author.profile', 'ratings', 'contributors.profile'].forEach((load) => {
        queryParams.append('load[]', load)
      })

      const response = await fetch({
        url: '/api/courses',
        queryParams
      })
      // If it's the first page, replace the courses array
      // Otherwise, append the new courses
      if (page === 1) {
        courses.value = response.data.data
        currentPage.value = 1
      } else {
        courses.value = [...courses.value, ...response.data.data]
        currentPage.value = page
      }

      // Check if we've reached the last page
      hasMore.value = response.data.data.length === per_page
    } finally {
      isLoading.value = false
    }
  }

  async function fetchStatNumbers(additionalParams?: Record<string, string | number | boolean>) {
    const queryParams = new URLSearchParams()
    queryParams.append('nopagination', '1')
    queryParams.append('unhidden_only', '1')
    queryParams.append('linkedin_only', 'true')
    queryParams.append('enrollment_status', 'enrolled')

    if (additionalParams) {
      Object.entries(additionalParams).forEach(([key, value]) => {
        queryParams.append(key, value.toString())
      })
    }

    const response = await fetch({
      url: '/api/courses',
      queryParams: queryParams
    })

    const data = response.data.data

    stats.value = {
      enrolled: data.length,
      completed: data.filter((course: Course) => course.is_enrolled?.status === 'completed').length,
      in_progress: data.filter((course: Course) => course.is_enrolled?.status === 'in-progress')
        .length
    }
  }

  async function fetch(params: { url: string; queryParams: URLSearchParams }) {
    const token = window.localStorage.getItem('goteam_token')

    if (!token) {
      throw new Error('No GoTeam token found')
    }

    try {
      return await axios.get(
        `${import.meta.env.VITE_DOTHIS_URL}${params.url}?${params.queryParams.toString()}`,
        {
          headers: {
            Accept: 'application/json',
            'X-DTT-ORG': import.meta.env.VITE_X_DTT_ORG ? `${import.meta.env.VITE_X_DTT_ORG}` : 'goteam', 
            Authorization: `Bearer ${token}`
          }
        }
      )
    } catch (error: any) {
      if (error.response?.status === 401) {
        return {
          data: {
            data: []
          }
        }
      }
        
      throw error
    }
  }

  return {
    courses,
    stats,
    isLoading,
    hasMore,
    currentPage,
    fetchCourses,
    fetchStatNumbers
  }
})

interface Course {
  course_id: number
  title: string
  image_url: string
  author: {
    name: string
  }
  date_created: string
  total_lessons: number
  total_topics: number
  is_enrolled?: {
    status: string
    completion: number
    progress: {
      total_lessons: number
      done_lessons: number
    }
  }
}

interface Stats {
  enrolled: number
  completed: number
  in_progress: number
}
