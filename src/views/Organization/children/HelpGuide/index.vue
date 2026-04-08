<template>
  <div class="flex h-full">
    <div class="p-4 h-full flex-grow flex flex-col">
      <div class="grow container">
        <div class="bg-white shadow-xl rounded-md h-full flex flex-col dark:bg-black-700">
          <div class="border-b p-4 flex items-center dark:border-b-gray-600">
            <Fa :icon="['fal', 'book-open']" class="mr-2 text-gray-700 dark:text-white" />
            <div class="text-lg text-gray-900 mb-0 mr-auto dark:text-white">Help Guide</div>
          </div>

          <div class="flex grow overflow-hidden">
            <!-- Sidebar -->
            <div class="border-r w-[260px] flex flex-col shrink-0 dark:border-r-gray-600">
              <SearchBar v-model="searchQuery" />
              <SidebarNav :search-query="searchQuery" />
            </div>

            <!-- Content area -->
            <div class="grow relative">
              <PerfectScrollbar
                :key="$route.fullPath"
                class="!absolute h-full w-full"
                :options="{ wheelSpeed: 0.2 }"
              >
                <router-view class="grow" />
              </PerfectScrollbar>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SearchBar from './components/SearchBar.vue'
import SidebarNav from './components/SidebarNav.vue'

const searchQuery = ref('')
</script>
