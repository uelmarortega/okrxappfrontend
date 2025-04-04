<template>
  <div>
    <div class="datetime" v-if="!isLatestOnlyDisplay">
      <span class="bg-gray-200 rounded text-gray-500 dark:bg-black-600 dark:text-white !p-1 !px-2">
        {{ timestamp }}
      </span>
    </div>

    <div class="py-4">
      <div class="flex items-center">
        <div class="text-sm text-muted timestamp dark:text-black-400" v-if="!isLatestOnlyDisplay">{{ time }}</div>

        <div>
          <div v-if="subjectType == Model.Okrx">
            <OkrxLogs :activity="activity" :subjectId="subjectId" :isLatestOnlyDisplay="isLatestOnlyDisplay"
              :moduleType="moduleType" />
          </div>
          <!-- add other modules here -->
          <!-- make sure theres the activity and model type -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { isSameDay, isYesterday, format, isSameYear, parseISO } from 'date-fns';

// enums
import Model from '@/enum/modules/Model'

// types
import type { Activity } from '@/types/Activity/Activity'

// relative components
import OkrxLogs from './components/Okrx/index.vue'

const props = defineProps({
  activity: {
    type: Object as PropType<Activity>,
    required: true
  },
  subjectType: {
    type: String,
    required: true
  },
  subjectId: {
    type: Number,
    required: true,
  },
  isLatestOnlyDisplay: Boolean,
  moduleType: {
    type: String,
    default: 'okrx'
  }
})


const time = computed(() => {
  var dateTime = parseISO(props.activity?.created_at);
  return format(dateTime, 'h:mma');
})

const timestamp = computed(() => {
  var date = parseISO(props.activity?.created_at)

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
  min-width: 55px;
}

.datetime {
  position: relative;

  span {
    position: relative;
    padding: 0 10px;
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
  
  .dark &::before {
    background-color: #787E95;
  }
}
</style>