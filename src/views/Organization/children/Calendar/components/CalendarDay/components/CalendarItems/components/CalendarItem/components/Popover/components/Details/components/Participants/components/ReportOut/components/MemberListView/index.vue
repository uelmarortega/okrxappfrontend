<template>
  <div>
    <ul class="member-list flex dark:text-black-400">
      <li v-for="member in visibleMembers" :key="member.user_id">
        <Member class="item" :reporter="member" />
      </li>
      <li v-if="reporters.length > max">
        <div class="mr-3 pt-2 text-xs text-muted whitespace-nowrap">
          + {{ reporters.length - max }} more
        </div>
      </li>
    </ul>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// relative components
import Member from './components/Member.vue'
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter';

const props = defineProps({
  reporters: {
    type: Array as PropType<ReportOutReporter[]>,
    required: true
  },
  max: {
    default: 5
  }
})

const visibleMembers = computed<any>(() => {
  var visibleMembers = []
  for (var i = 0; i < (props.reporters.length > props.max ? props.max : props.reporters.length); i++) {
    visibleMembers.push(props.reporters[i])
  }

  return visibleMembers
})
</script>
<style lang="scss" scoped>
.member-list {
  padding: 0 0 0 0.35rem;
  list-style: none;
  margin: 0px;
  .item {
    display: inline-block;
    &:first-child {
      margin-left: 0;
    }
  }
}
</style>
