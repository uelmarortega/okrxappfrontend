<template>
  <div v-if="link">
    <router-link ref="reportOutLink" class="block text-inherit p-1 hover:text-primary" :to="link">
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
import { useToast } from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-bootstrap.css';
import useClipboard from 'vue-clipboard3';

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
const $toast = useToast();
const { toClipboard } = useClipboard()

// methods
function copyLink() {

  toClipboard('copy')

  $toast.success('Link copied', {
    position: 'top-right',
  })
}
</script>