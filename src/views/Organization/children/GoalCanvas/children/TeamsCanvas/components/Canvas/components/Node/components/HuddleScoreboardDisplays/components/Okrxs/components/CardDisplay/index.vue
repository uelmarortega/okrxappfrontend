<template>
  <div>
    <div class="border-t border-gray-300">
      <ProgressDetail v-if="okrx" :okrx="okrx.okrx" />
    </div>
    <div v-for="(child) in okrx.children"
        :key="child.okrx_id" class="border-t border-gray-300">
      <ProgressDetail v-if="child" :okrx="child" />
    </div>
  </div>
</template>
<script setup lang="ts">
// relative components
import ProgressDetail from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/Node/components/HuddleScoreboardDisplays/components/OkrxDisplays/components/CardDisplay/components/ProgressDetail/index.vue'

defineProps({
  okrx: {
    type: Object,
    required: true
  },
})

</script>
