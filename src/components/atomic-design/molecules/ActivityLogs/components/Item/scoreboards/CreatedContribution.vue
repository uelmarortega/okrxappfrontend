<template>
  <div class="flex items-center">
    <div class="mr-2">
      <UserAvatar :user="causer" v-tippy="causer?.profile?.full_name" />
    </div>
    <div>
      <span class="text-gray-500" v-html="generateActivityDescription(activity?.properties)"></span>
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
  recipient: Record<string, string>;
}

const causer = computed(() => props.activity?.causer)

function generateActivityDescription(properties: LogProperties): string {
  const { attributes, recipient } = properties;

  // Format the date using date-fns to "MMMM d" format
  const formattedDate = format(new Date(attributes.date), 'MMMM d');

  // Generate the description
  return `created the contribution value on <span class="text-gray-700">${formattedDate}</span> for <span class="text-gray-700">${attributes.type == 'okr' ? recipient?.objective_statement || recipient?.xfactor_statement : recipient?.xfactor_statement || recipient?.objective_statement}</span> to <span class="text-gray-700">${attributes?.contribution}</span>.`;
}
</script>
