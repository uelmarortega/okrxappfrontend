<template>
  <div>
    <InfiniteScrollActivity :query="query" :store="activityStore()" identifierField="activity_log_id"
      class="w-full max-h-[400px] top-full">
      <template v-slot:body="item">
        <!-- item -->
        <ActivityLogs :actionable-data="okrx" :activity="item" :activity-type="ActivityLogType.Okrx" />
      </template>
    </InfiniteScrollActivity>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enums
import ActivityLogType from '@/enum/modules/activity/ActivityType';

// stores
import { activityStore } from '@/stores/activity/activity'

// common components
import ActivityLogs from '@/components/atomic-design/molecules/ActivityLogs/index.vue'

// relative components
import InfiniteScrollActivity from './components/InfiniteScrollActivity.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const query = computed(() => {
  return {
    subject_type: 'okrx',
    subject_id: props.okrx.okrx_id,
  }
})
</script>