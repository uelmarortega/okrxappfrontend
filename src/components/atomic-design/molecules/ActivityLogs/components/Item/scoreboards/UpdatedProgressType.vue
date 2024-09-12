<template>
  <div class="flex items-center">
    <div class="mr-2">
      <UserAvatar :user="causer" v-tippy="causer?.profile?.full_name" />
    </div>
    <div>
      <span class="text-gray-500" v-html="generateActivityDescription(activity.properties)"></span>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

const props = defineProps({
  activity: {
    type: Object,
    required: true
  },
})

interface LogProperties {
  old: Record<string, string>;
  attributes: Record<string, string>;
}

const causer = computed(() => props.activity?.causer)

function generateActivityDescription(properties: LogProperties): string {
  const { old, attributes } = properties;

  // Check if the value has changed
  if (old.progress_type !== attributes.progress_type) {
    return `updated the scoreboard's <span class="text-gray-700">Key Result Progress Type</span> from <span class="text-gray-700 capitalize">${old.progress_type}</span> to <span class="text-gray-700 capitalize">${attributes.progress_type}</span>.`;
  }

  return 'No changes detected.';
}
</script>
