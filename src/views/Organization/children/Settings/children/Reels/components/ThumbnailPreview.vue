<template>
  <div v-if="file && storedReel" class="relative h-[100px] w-[56px] overflow-hidden rounded">
    <img class="w-full h-full" :src="file.thumbnail" alt="" :style="'object-fit:'+storedReel.object_fit">
    <div @click="play" class="cursor-pointer absolute-center h-[50px] w-[50px] rounded-full bg-gray-950/50 text-white">
      <Fa :icon="['fal', 'circle-play']" class="h-full" />
    </div>

    <ReelPreview :reel="storedReel" ref="reelPreview" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';

// stores
import { reelStore } from '@/stores/reel/reel';

// types
import type { Reel } from '@/types/Reel/Reel';

// common components
import ReelPreview from '@/components/atomic-design/molecules/Reel/ReelPreview/index.vue';

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  }
})

// state
const reelPreview = ref<InstanceType<typeof ReelPreview>>()

// computed
const storedReel = computed(() => reelStore().entries.find(i => i.reel_id === props.reel.reel_id))
const file = computed(() => storedReel.value?.files[0])

// methods
function play() {
  if (reelPreview.value) {
    reelPreview.value.show()
  }
}
</script>