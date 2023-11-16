<template>
  <div v-if="storedReel">
    {{ useDateFormatter().formatDateTime(storedReel.schedule === ReelSchedule.SpecificDate ? new Date(parseInt(storedReel.scheduled_at)) : storedReel.created_at) }}
  </div>
</template>
<script setup lang="ts">
import { useDateFormatter } from '@/composables/utils/useDateFormatter';
import ReelSchedule from '@/enum/modules/Reel/ReelSchedule';
import { reelStore } from '@/stores/reel/reel';
import type { Reel } from '@/types/Reel/Reel';
import { computed, type PropType } from 'vue';

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  }
})

// computed
const storedReel = computed(() => reelStore().entries.find(i => i.reel_id === props.reel.reel_id))
</script>