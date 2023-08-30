<template>
  <div class="p-3">
    <div class="mb-3 flex">
      <div>Task Priorities</div>
      <div class="mx-auto">Date Navigation</div>
    </div>

    <div v-if="taskPriorityFormat === '1-3-5-model'" class="bg-slate-50 p-3 rounded flex">
      <div class="w-full">
        <V135Model :currentHuddleUser="currentHuddleUser"/>
      </div>
      <div class="p-4 mt-10">
        <Fa :icon="['fal', 'arrow-right']" class="text-slate-500" />
      </div>
      <div class="w-full"></div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user';

// relative components
import V135Model from './components/135Model/index.vue';

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  }
})

// computed
const currentHuddleUser = computed(() => huddleUserStore().entries.find((i:any) => i.huddle_user_id === huddleUserStore().current_huddle_user_id))
const taskPriorityFormat = computed(() => currentHuddleUser?.value?.task_priority_format || props.huddle.task_priority_format)
</script>