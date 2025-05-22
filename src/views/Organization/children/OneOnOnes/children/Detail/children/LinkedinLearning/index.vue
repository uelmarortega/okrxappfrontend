<template>
  <div class="p-4">
    <div class="container">
      <div class="text-lg font-semibold mb-5 dark:text-white">LinkedIn Learning</div>
    </div>

    <div class="flex items-center space-x-4">
      <div class="w-full flex py-3 px-5 space-x-4 rounded-md shadow dark:bg-black-800">
        <div class="bg-blue-100 rounded-full p-4 flex items-center justify-center">
          <Fa :icon="['fal', 'graduation-cap']" class="w-8 h-4 text-2xl text-blue-600" />
        </div>
        <div class="flex flex-col space-y-2">
          <div>
            <h2 class="text-gray-700 font-semibold dark:text-white">Courses Enrolled</h2>
          </div>
          <div>
            <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">{{ 10 }}</h1>
          </div>
        </div>
      </div>
      <div class="w-full flex py-2 px-5 space-x-4 rounded-md shadow dark:bg-black-800">
        <div class="bg-green-100 rounded-full p-4 flex items-center justify-center">
          <Fa :icon="['fal', 'check']" class="w-8 h-4 text-2xl text-green-600" />
        </div>
        <div class="flex flex-col space-y-2">
          <div>
            <h2 class="text-gray-700 font-semibold dark:text-white">Completed</h2>
          </div>
          <div>
            <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">{{ 10 }}</h1>
          </div>
        </div>
      </div>
      <div class="w-full flex py-2 px-5 space-x-4 rounded-md shadow dark:bg-black-800">
        <div class="bg-orange-100 rounded-full p-4 flex items-center justify-center">
          <Fa :icon="['fal', 'timer']" class="w-8 h-4 text-2xl text-orange-600" />
        </div>
        <div class="flex flex-col space-y-2">
          <div>
            <h2 class="text-gray-700 font-semibold dark:text-white">In Progress</h2>
          </div>
          <div>
            <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">{{ 10 }}</h1>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-5">
      <h5 class="text-gray-700 font-semibold dark:text-white mb-5">Courses Enrolled</h5>
<!-- 
      <div class="overflow-y-auto max-h-[670px]"> -->
        <div v-if="!coursesApi.courses.length && coursesApi.isLoading">
          <h1 class="text-center text-gray-700 font-semibold dark:text-white animate-pulse">Fetching enrolled courses...</h1>
        </div>
        <div v-else class="space-y-3">
          <template v-if="coursesApi.courses.length > 0">
            <div v-for="course in coursesApi.courses" :key="course.course_id"
              class="w-full h-40 border bg-white dark:bg-black-800 dark:border-gray-600 flex">
              <img class="w-72 h-full object-cover" :src="course.image_url" />
              <div class="flex flex-col grow">
                <div class="px-5 mt-4">
                  <h3 class="text-gray-800 font-semibold dark:text-white">{{ course.title }}</h3>
                  <p class="text-gray-600 text-sm dark:text-black-400">by {{ course.author.name }} on {{ format(new
                    Date(course.date_created), 'MMM d, yyyy') }}</p>
                </div>
                <div class="flex items-center mt-6 mb-3 px-5">
                  <p class="text-gray-600 text-sm dark:text-black-400">
                    {{ course.total_lessons }} {{ course.total_lessons === 1 ? 'Lesson' : 'Lessons' }}
                  </p>
                  <span class="mx-2 text-gray-600">•</span>
                  <p class="text-gray-600 text-sm dark:text-black-400">
                    {{ course.total_topics }} {{ course.total_topics === 1 ? 'Topic' : 'Topics' }}
                  </p>
                </div>
                <div class="w-full h-full flex border-t border-t-gray-200 dark:border-t-gray-600">
                  <div class="w-full flex flex-col justify-between">
                    <div class="flex justify-between px-5 mt-2">
                      <div>
                        <p class="text-gray-600 text-sm dark:text-black-400">My Progress</p>
                      </div>
                      <div class="flex items-center">
                        <p class="text-gray-600 text-sm"
                          :class="`text-${getProgressColor(course.is_enrolled.completion)}-400`">{{
                            course.is_enrolled.completion }}%</p>
                        <span class="mx-2 text-gray-600">•</span>
                        <p class="text-gray-600 text-sm dark:text-black-400">
                          {{ course.is_enrolled.progress?.done_lessons ?? 0 }} of {{ course.total_lessons ?? 0 }} {{
                            course.total_lessons === 1 ? 'Lesson' : 'Lessons' }}
                        </p>
                      </div>
                    </div>
                    <div class="bg-gray-300 dark:bg-black-600">
                      <!-- bg-orange-400 bg-green-400 -->
                      <div :class="`bg-${getProgressColor(course.is_enrolled.completion)}-400`" class="h-3"
                        :style="{ width: `${course.is_enrolled.completion}%` }"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div ref="target" class="h-10 flex items-center justify-center">
              <div v-if="isLoadingMore" class="text-gray-600 dark:text-gray-400 animate-pulse">Loading more courses...</div>
              <div v-else-if="!coursesApi.hasMore" class="text-gray-600 dark:text-gray-400">No more courses to load</div>
            </div>
          </template>
          <template v-else>
            <h1 class="text-center text-gray-700 font-semibold dark:text-white">No courses enrolled</h1>
          </template>
        </div>
      <!-- </div> -->
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue';
import { format } from 'date-fns'
import { useInfiniteScroll } from '@vueuse/core'

// stores
import { coursesStore } from '@/stores/dothis/courses'

const coursesApi = coursesStore()
const isLoadingMore = ref(false)
const target = ref<HTMLElement | null>(null)

function getProgressColor(progress: number) {
  if (progress === 100) return 'green'
  if (progress >= 1) return 'orange'
  return ''
}

async function loadMore() {
  if (isLoadingMore.value || !coursesApi.hasMore) return
  isLoadingMore.value = true
  await coursesApi.fetchCourses({ page: coursesApi.currentPage + 1 })
  isLoadingMore.value = false
}

useInfiniteScroll(
  target,
  async () => {
    await loadMore()
  },
  { distance: 10 }
)

onMounted(() => {
  coursesApi.fetchCourses({ page: 1 })
})  
</script>