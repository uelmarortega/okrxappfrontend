<template>
  <!-- WHEN USING THIS - always include height-limit class to show scroll -->
  <InfiniteScroll :query="query" :store="activityStore()" identifierField="activity_log_id" class="w-full top-full">
    <template v-slot:body="item">
      <Item :activity="item" :subjectType="subjectType" :subjectId="subjectId" />
    </template>
  </InfiniteScroll>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'


// stores
import { activityStore } from '@/stores/activity/activity'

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
})

const query = computed(() => {
  return {
    subject_type: props.subjectType,
    subject_id: props.subjectId,
  }
})
</script>
