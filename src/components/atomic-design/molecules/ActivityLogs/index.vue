<template>
  <div>
    <div class="timestamp">
      <span class="!bg-gray-200 rounded text-gray-500 !p-1 !px-2">
        {{ timestamp }}
      </span>
    </div>

    <div class="py-4">
      <!-- @vue-ignore -->
      <Item :activity="activity" :activity-type="ActivityLogType.Okrx" :actionable-data="actionableData" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { isSameDay, isYesterday, format, isSameYear, parseISO } from 'date-fns';

// enums
import ActivityLogType from '@/enum/modules/activity/ActivityType';

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { Activity } from '@/types/Activity/Activity'

// relative components
import Item from './components/Item/index.vue'


type ActionableData = Okrx

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  activity: {
    type: Object as PropType<Activity>,
    required: true
  },
  activityType: {
    type: String,
    required: true
  }
})



const timestamp = computed(() => {
  var date = parseISO(props.activity.created_at)

  if (isSameDay(date, new Date())) {
    return 'Today';
    // @ts-ignore
  } else if (isYesterday(date, new Date())) {
    return 'Yesterday'
  } else if (isSameYear(date, new Date())) {
    return format(date, 'eeee, MMMM do')
  } else {
    return format(date, 'eeee, MMMM do, yyyy')
  }
})

</script>

<style lang="scss" scoped>
.timestamp {
  position: relative;

  span {
    position: relative;
    padding: 0 10px;
    background-color: #fff;
    z-index: 1;
  }

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 100%;
    height: 0.5px;
    background-color: #e0e0e0;
  }
}
</style>