<template>
  <div class="flex items-center">
    <div>
      <span class="text-gray-500 dark:text-black-400" v-html="generateActivityDescription(activity.properties)"></span>
    </div>
  </div>
</template>

<script setup lang="ts">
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
  const { old, attributes } = properties;

  // Check if the current_value has changed
  if (old.current_value !== attributes.current_value) {
    return `Updated the <span class="text-gray-700 dark:text-white">Total</span> value from <span class="text-gray-700 dark:text-white">${old.current_value == null ? 'Empty' : old.current_value}</span> to <span class="text-gray-700 dark:text-white">${attributes.current_value}</span>.`;
  }

  return 'No changes detected.';
}

</script>
