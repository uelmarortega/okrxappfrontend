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
import { format } from 'date-fns';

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

  // Format the date using date-fns to "MMMM d" format
  const formattedDate = format(new Date(attributes.date), 'MMMM d');

  // Check if the value has changed
  if (old.value !== attributes.value) {
    return `Updated the <span class="text-gray-700">Progress</span> value for <span class="text-gray-700">${formattedDate}</span> from <span class="text-gray-700">${old.value}</span> to <span class="text-gray-700">${attributes.value}</span>.`;
  }

  return 'No changes detected.';
}
</script>
