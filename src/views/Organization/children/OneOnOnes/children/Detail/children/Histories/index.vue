<template>
  <div class="p-4">
    <div class="container" v-if="oneOnOne">
      <div class="text-lg font-semibold mb-5 dark:text-white">1:1 Meeting Room History</div>

      <div class="mb-5">
        <div class="content">
          <div class="line-nav flex border-b dark:border-b-gray-600">
            <!-- <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'overview' ? 'active text-primary border-b-2 border-primary dark:text-white dark:border-white' : 'text-gray-500 dark:text-black-400'"
              @click="view = 'overview'">Overview</div> -->
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'history' ? 'active text-primary border-b-2 border-primary dark:text-white dark:border-white' : 'text-gray-500 dark:text-black-400'"
              @click="view = 'history'">History</div>
          </div>

          <div class="py-3 pt-5">
            <Detail v-if="view == 'overview'" :oneOnOne="oneOnOne" />
            <History v-if="view == 'history'" :oneOnOne="oneOnOne" />
          </div>
        </div>
      </div>
    </div>
    <div v-else class="absolute-center text-center">
      <LoaderPlaceholder />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// relative components
import Detail from './components/Detail/index.vue'
import History from './components/History/index.vue'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const view = ref('history')
</script>