<template>
  <div>
    <VideoPlayer ref="videoPlayer" :file="file" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// custom types
import type { Framework } from '@/types/Framework/Framework';

// common components
import VideoPlayer from '@/components/atomic-design/organisms/VideoRoom/components/VideoFeed/components/VideoPlayer.vue';

const props = defineProps({
  framework: {
    type: Object as PropType<Framework>,
    required: true
  }
})

// computed
const file = computed(() => props.framework.files[0])
</script>