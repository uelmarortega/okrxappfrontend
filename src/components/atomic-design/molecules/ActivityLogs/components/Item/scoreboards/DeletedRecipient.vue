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
  old: Record<string, string>;
  attributes: Record<string, string>;
  statement: Record<string, string>;
}

const causer = computed(() => props.activity?.causer)

function generateActivityDescription(properties: LogProperties): string {
  const { statement } = properties;

  // Generate the description
  return `Removed this ${props.actionableData.type == 'okr' ? 'scoreboard' : 'xfactor'} as recipient for <span class="text-gray-700">${statement.type == 'okr' ? statement?.objective_statement || statement?.xfactor_statement : statement?.xfactor_statement || statement?.objective_statement}</span>.`;
}
</script>
