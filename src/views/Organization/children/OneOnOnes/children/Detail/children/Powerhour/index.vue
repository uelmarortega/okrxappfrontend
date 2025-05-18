<template>
  <div class="p-4">
    <div class="container" v-if="oneOnOne">
      <div class="text-lg font-semibold mb-5 dark:text-white">Power Hour</div>

      <div class="mb-5">
        <div class="content">
          <div class="line-nav flex border-b dark:border-b-gray-600">
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'statistics' ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'"
              @click="view = 'statistics'">Statistics</div>
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'leaderboard' ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'"
              @click="view = 'leaderboard'">Leaderboard</div>
          </div>

          <div class="py-3 pt-5">
            <Statistics v-if="view == 'statistics'" :oneOnOne="oneOnOne" />
            <Leaderboard v-if="view == 'leaderboard'" :oneOnOne="oneOnOne" />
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
import Statistics from './components/Statistics/index.vue'
import Leaderboard from './components/Leaderboard/index.vue'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const view = ref('statistics')
</script>