<template>
  <div class="pr-3" v-if="isInTaskPriorities || isInWeeklyPlanner">
    <Button v-if="!isInWeeklyPlanner" :to="{ name: 'huddle.main.weekly_planner' }" :variant="isDark ? 'primary' : 'light'">
      <Fa class="mr-2" :icon="['fal', 'calendar-lines-pen']"/>
      Weekly Planner
    </Button>
    <Button v-else :to="{ name: 'huddle.main.top_priorities' }">
      <Fa class="mr-2" :icon="['fal', 'chevron-double-left']"/>
      Back to Huddle View
    </Button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { useRoute } from 'vue-router';
import { computed } from 'vue';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';

//store
import { useThemeStore } from '@/stores/theme/theme';

const route = useRoute();

// computed
const isDark = computed(() => useThemeStore().theme === "dark")
const isInWeeklyPlanner = computed(() => {
  return route.name === 'huddle.main.weekly_planner';
});
const isInTaskPriorities = computed(() => {
  return route.name === 'huddle.main.top_priorities';
});
</script>