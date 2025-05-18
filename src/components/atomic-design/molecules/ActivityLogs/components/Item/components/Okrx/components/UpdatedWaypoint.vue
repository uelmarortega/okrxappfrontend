<template>
  <div>
    <span class="text-gray-500 dark:text-black-400" v-html="generateActivityDescription(activity.properties)"></span>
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

  // Utility to transform param keys (uppercase and remove underscores)
  const transformParamKey = (key: string) => {
    return key.replace(/_/g, ' ').toUpperCase();
  };

  // Initialize the description array
  const descriptions: string[] = [];

  // Dynamically process each key in the attributes (ignoring `updated_at`)
  Object.keys(attributes).forEach((key) => {
    if (key !== 'updated_at') {
      const transformedKey = transformParamKey(key);
      const oldValue = old[key] || 'N/A'; // Handle case where old value might be missing
      const newValue = attributes[key];

      // Add the description for the updated field with text-gray-700 class applied
      if (oldValue !== newValue) {
        descriptions.push(
          `Updated the WAYPOINT <span class="text-gray-700 dark:text-white">${transformedKey}</span> to <span class="text-gray-700 dark:text-white">"${newValue}"</span>.<br>`
        );
      }
    }
  });

  // Join all descriptions and return as a single string with new lines using <br>
  return descriptions.length > 0 ? descriptions.join('') : 'No changes detected.';
}
</script>
