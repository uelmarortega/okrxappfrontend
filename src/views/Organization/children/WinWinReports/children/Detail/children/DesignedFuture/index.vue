<template>
  <div class="w-full min-h-full bg-white rounded border flex flex-col dark:bg-black-700 dark:border-gray-600" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3 flex dark:border-b-gray-600">
      <div class="font-semibold text-lg dark:text-white">Designed Future</div>
    </div>
    <div class="relative grow p-4">
      <Note class="mb-3" title="What is your 3 year career goal?" type="three_year_career_goal"
        :winWinReport="winWinReport" />
      <Note class="mb-3" title="What is your salary goal? by when?" type="salary_goal" :winWinReport="winWinReport" />
      <Note class="mb-3"
        :title="`What are you currently not doing that you would like to do to add value to the growth of ${organizationName} to help us help you reach your goals?`"
        type="value_add" :winWinReport="winWinReport" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// relative components
import Note from './components/Note.vue';
import { authStore } from '@/stores/auth';

defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean
  },
})

// computed
const organizationName = computed(() => authStore().currentOrganization?.name)
</script>