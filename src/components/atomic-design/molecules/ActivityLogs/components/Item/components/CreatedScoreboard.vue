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
  const { attributes } = properties;

  // Generate the description
  return `Created the ${attributes.type == 'okr' ? 'scoreboard' : 'xfactor'} <span class="text-gray-700 capitalize">${attributes.type == 'okr' ? attributes.objective_statement : attributes.xfactor_statement}</span>.`;
}
</script>
