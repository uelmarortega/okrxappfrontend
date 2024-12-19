<template>
  <div v-if="roadblocks.length > 0" class="flex items-center text-sm text-gray-500"
    v-tippy="`${roadblocks.length} Roadblocks`">
    <RoadBlock />
  </div>
</template>
<script setup lang="ts">
import RoadBlock from '@/components/atomic-design/atoms/icons/huddle/RoadBlock.vue';
import { taskLinkStore } from '@/stores/task/task_link';
import type { Task } from '@/types/Task/Task';
import { computed, type PropType } from 'vue';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  },
})

// computed
const roadblocks = computed(() => taskLinkStore().entries.filter(i => i.task_id === props.task.task_id))
</script>