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
  const { attributes } = properties;

  let itemType = 'xfactor'; // Default type

  if (attributes.type === 'okr') {
    itemType = 'scoreboard';
  } else if (!attributes.type && (attributes.okrxable_type === 'huddle-kpi' || attributes.okrxable_type === 'user-kpi')) {
    itemType = 'kpi';
  }

  // Generate the description
  return `Created the ${itemType} <span class="text-gray-700 dark:text-white capitalize">${attributes.type === 'okr' || attributes.okrxable_type === 'huddle-kpi' || attributes.okrxable_type === 'user-kpi' ? attributes.objective_statement : attributes.xfactor_statement
    }</span>.`;
}

</script>
