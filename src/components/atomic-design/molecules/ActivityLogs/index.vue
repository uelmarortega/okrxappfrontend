<template>
  <!-- WHEN USING THIS - always include height-limit class to show scroll -->
  <InfiniteScroll :query="query" :store="activityStore()" identifierField="activity_log_id" class="w-full top-full"
    v-if="!isLatestOnlyDisplay">
    <template v-slot:body="item">
      <Item :activity="item" :subjectType="subjectType" :subjectId="subjectId" :moduleType="moduleType" />
    </template>

    <!-- Custom noResult slot -->
    <template v-slot:noResult>
      <div class="flex items-center text-center text-gray-500 p-2">
        <div class="flex-grow border-t border-[#e0e0e0] dark:border-t-gray-600"></div>
        <span class="px-2 dark:text-black-400">No Activity Logs</span>
        <div class="flex-grow border-t border-[#e0e0e0] dark:border-t-gray-600"></div>
      </div>
    </template>
  </InfiniteScroll>
  <div v-else class="w-full">
    <!-- @vue-ignore -->
    <Item :activity="latestActivity" :subjectType="subjectType" :subjectId="subjectId"
      :isLatestOnlyDisplay="isLatestOnlyDisplay" :moduleType="moduleType" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// stores
import { activityStore } from '@/stores/activity/activity'

// types
import type { Activity } from '@/types/Activity/Activity'

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'

// relative components
import Item from './components/Item/index.vue'

const props = defineProps({
  subjectType: {
    type: String,
    required: true,
  },
  subjectId: {
    type: Number,
    required: true,
  },

  //used for scoreboard activities reports
  isLatestOnlyDisplay: Boolean,
  latestActivity: {
    type: Object as PropType<Activity>,
  },

  moduleType: {
    type: String,
    default: 'okrx'
  }
})

const query = computed(() => {
  return {
    subject_type: props.subjectType,
    subject_id: props.subjectId,
  }
})
</script>
