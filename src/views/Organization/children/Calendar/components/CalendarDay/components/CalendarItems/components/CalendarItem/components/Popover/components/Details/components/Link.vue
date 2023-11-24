<template>
  <div v-if="link">
    <router-link ref="report_out-link" class="block text-inherit p-1 hover:text-primary"
      :to="link">
      <Fa :icon="['fal', 'info-circle']" class="mr-2" />
      More Info
    </router-link>
    <button @click="copyLink" class="block btn btn-sm text-left w-full p-1">
      <Fa :icon="['fal', 'link']" class="mr-2" />
      Copy Report Out Link
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { Schedule } from '@/types/Schedule/Schedule';
import useModule from '@/composables/utils/useModule';

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
})

// computed
const link = computed(() => useModule().getModuleLink(props.schedule.scheduleable_id, props.schedule.scheduleable_type))

// methods
function copyLink() {
  // 
}
</script>