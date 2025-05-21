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

      <div class="w-full h-40 border bg-white dark:bg-black-800 dark:border-gray-600 flex">
        <div class="bg-gray-500 w-56 h-full"></div>
        <div class="flex flex-col grow">
          <div class="px-5 mt-4">
            <h3 class="text-gray-800 font-semibold dark:text-white">Accessible Layout for the Web</h3>
            <p class="text-gray-600 text-sm dark:text-black-400">by LinkedIn Learning on Feb 13, 2025</p>
          </div>
          <div class="flex items-center mt-6 mb-3 px-5">
            <p class="text-gray-600 text-sm dark:text-black-400">5 Lessons</p>
            <span class="mx-2 text-gray-600">•</span>
            <p class="text-gray-600 text-sm dark:text-black-400">14 Topics</p>
          </div>
          <div class="w-full h-full flex border-t border-t-gray-200 dark:border-t-gray-600">
            <div class="w-full flex flex-col justify-between">
              <div class="flex justify-between px-5 mt-2">
                <div>
                  <p class="text-gray-600 text-sm dark:text-white">My Progress</p>
                </div>
                <div class="flex items-center">
                  <p class="text-gray-600 text-sm dark:text-white">100%</p>
                  <span class="mx-2 text-gray-600">•</span>
                  <p class="text-gray-600 text-sm dark:text-black-400">5 of 10 Lessons</p>
                </div>
              </div>
              <div class="bg-gray-300">
                <div class="bg-green-400 h-3" :style="{ width: '50%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

</script>