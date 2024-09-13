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
  actionableData: {
    type: Object,
    required: true
  },
  activity: {
    type: Object,
    required: true
  },
})

interface LogProperties {
  contributor: Record<string, string>;
  recipient: Record<string, string>;
}

const causer = computed(() => props.activity?.causer)

function generateActivityDescription(properties: LogProperties): string {
  const { contributor } = properties;

  // Generate the description
  return `disconnected a contributor ${props.actionableData.type == 'okr' ? 'scoreboard' : 'xfactor'}: <span class="text-gray-700">${contributor.type == 'okr' ? contributor?.objective_statement || contributor?.xfactor_statement : contributor?.xfactor_statement || contributor?.objective_statement}</span>.`;
}
</script>
