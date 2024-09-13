<template>
  <div class="flex items-center">
    <div class="mr-2">
      <!-- <UserAvatar :user="causer" /> -->
    </div>
    <div>
      <span class="text-gray-500" v-html="generateActivityDescription(activity.properties)"></span>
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
  cumulative_average_value: Record<string, string>; // strictly for cumulative
}

function generateActivityDescription(properties: LogProperties): string {
  const attributes = properties;

  return `System updated the scoreboard's <span class="text-gray-700">Cumulative</span> value to <span class="text-gray-700">${attributes.cumulative_average_value}</span>.`;
}

</script>
