<template>
  <div class="p-4" v-if="authStore().isCurrentOrganizationGoTeam">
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
            <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">{{ coursesApi.stats.enrolled }}</h1>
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
            <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">{{ coursesApi.stats.completed }}</h1>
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
            <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">{{ coursesApi.stats.in_progress }}</h1>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-5">
      <h5 class="text-gray-700 font-semibold dark:text-white mb-5">Courses Enrolled</h5>
      <div v-if="!coursesApi.courses.length && coursesApi.isLoading">
        <div class="space-y-3">
          <div v-for="i in 3" :key="i"
            class="w-full h-40 border bg-white dark:bg-black-800 dark:border-gray-600 flex animate-pulse">
            <div class="w-72 h-full bg-gray-200 dark:bg-gray-700"></div>
            <div class="flex flex-col grow">
              <div class="px-5 mt-4">
                <div class="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div class="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 mt-2 rounded"></div>
              </div>
              <div class="flex items-center mt-6 mb-3 px-5">
                <div class="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <span class="mx-2 text-gray-300 dark:text-gray-600">•</span>
                <div class="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
              <div class="w-full h-full flex border-t border-t-gray-200 dark:border-t-gray-600">
                <div class="w-full flex flex-col justify-between">
                  <div class="flex justify-between px-5 mt-2">
                    <div>
                      <div class="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                    <div class="flex items-center">
                      <div class="h-4 w-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <span class="mx-2 text-gray-300 dark:text-gray-600">•</span>
                      <div class="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </div>
                  <div class="bg-gray-200 dark:bg-gray-700 h-3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="space-y-3">
        <template v-if="coursesApi.courses.length > 0">
          <div v-for="course in coursesApi.courses" :key="course.course_id"
            class="w-full h-40 border bg-white dark:bg-black-800 dark:border-gray-600 flex">
            <img class="w-72 h-full object-cover" :src="course.image_url" />
            <div class="flex flex-col grow">
              <div class="px-5 mt-4">
                <h3 class="text-gray-800 font-semibold dark:text-white">{{ course.title }}</h3>
                <p v-if="course.author" class="text-gray-600 text-sm dark:text-black-400">by {{ course.author.name }} on
                  {{ format(new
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
              <div v-if="course.is_enrolled"
                class="w-full h-full flex border-t border-t-gray-200 dark:border-t-gray-600">
                <div class="w-full flex flex-col justify-between">
                  <div class="flex justify-between px-5 mt-2">
                    <div>
                      <p class="text-gray-600 text-sm dark:text-black-400">My Progress</p>
                    </div>
                    <div class="flex items-center">
                      <p class="text-gray-600 text-sm"
                        :class="`text-${getProgressColor(course.is_enrolled.completion)}-500`">{{
                          course.is_enrolled.completion }}%</p>
                      <span class="mx-2 text-gray-600">•</span>
                      <p class="text-gray-600 text-sm dark:text-black-400">
                        {{ course.is_enrolled.progress?.done_lessons ?? 0 }} of {{ course.total_lessons ?? 0 }} {{
                          course.total_lessons === 1 ? 'Lesson' : 'Lessons' }}
                      </p>
                    </div>
                  </div>
                  <div class="bg-gray-300 dark:bg-black-600">
                    <!-- bg-orange-500 bg-green-500 -->
                    <div :class="`bg-${getProgressColor(course.is_enrolled.completion)}-500`" class="h-3"
                      :style="{ width: `${course.is_enrolled.completion}%` }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div ref="target" class="h-10 flex items-center justify-center">
            <div v-if="isLoadingMore" class="text-gray-600 dark:text-gray-400 animate-pulse">Loading more courses...
            </div>
          </div>
        </template>
        <template v-else>
          <h1 class="text-center text-gray-700 font-semibold dark:text-white">No courses enrolled</h1>
        </template>
      </div>
    </div>
  </div>

  <div class="flex" v-else>
    <div class="container text-center absolute-center">
      <div class="text-lg font-semibold mb-5 dark:text-white">LinkedIn Learning is not available in this organization</div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue';
import { format } from 'date-fns'
import { useInfiniteScroll } from '@vueuse/core'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// stores
import { coursesStore } from '@/stores/dothis/courses'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';
import { userStore } from '@/stores/user';
import { authStore } from '@/stores/auth';

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const coursesApi = coursesStore()
const isLoadingMore = ref(false)
const target = ref<HTMLElement | null>(null)

const memberOneOnOneUser = computed(() => {
  const member = oneOnOneUserStore().entries.find((i) => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.role === OneOnOneUserRole.Member)

  return userStore().entries.find((i) => i.user_id === member?.user_id)
})

function getProgressColor(progress: number) {
  if (progress === 100) return 'green'
  if (progress >= 60) return 'orange'
  if (progress < 60) return 'red'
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
  if (authStore().isCurrentOrganizationGoTeam) {
    coursesApi.fetchCourses({ page: 1, additionalParams: { enrolled_email: memberOneOnOneUser.value?.email ?? '' } })
    coursesApi.fetchStatNumbers({ enrolled_email: memberOneOnOneUser.value?.email ?? '' })
  }
})  
</script>