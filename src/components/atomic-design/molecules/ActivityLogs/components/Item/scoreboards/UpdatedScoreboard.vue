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
          `updated the <span class="text-gray-700">${transformedKey}</span> to <span class="text-gray-700">"${newValue}"</span>.<br>`
        );
      }
    }
  });

  // Join all descriptions and return as a single string with new lines using <br>
  return descriptions.length > 0 ? descriptions.join('') : 'No changes detected.';
}
</script>
