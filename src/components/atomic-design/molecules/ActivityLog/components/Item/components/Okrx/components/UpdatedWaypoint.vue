<template>
  <div>
    <span class="text-gray-500" v-html="generateActivityDescription(activity.properties)"></span>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { format } from 'date-fns';

defineProps({
  activity: {
    type: Object,
    required: true
  },
})

interface LogProperties {
  old: Record<string, string>;
  attributes: Record<string, string>;
}

function generateActivityDescription(properties: LogProperties): string {
  const { attributes, old } = properties;

  // Format the date using date-fns to "MMMM d" format
  const formattedDate = format(new Date(attributes.date), 'MMMM d');

  // Generate the description
  return `Updated the <span class="text-gray-700">WAYPOINT</span> for <span class="text-gray-700">${formattedDate}</span> from ${old.value} to <span class="text-gray-700">${attributes.value}</span>.`;
}
</script>
