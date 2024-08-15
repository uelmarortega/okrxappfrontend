<template>
  <pre>timestamp:: {{ transcription.timestamp }}</pre>
  <pre>start::{{ transcription.start }}</pre>
  <pre>end::{{ transcription.end }}</pre>
  <div class="py-3">
    <div v-if="isSelf" class="flex items-start">
      <div class="flex items-center space-x-2">
        <div class="p-1 px-2 text-primary bg-blue-100 text-sm font-semibold rounded w-[150px]">
          <div class="flex space-x-2 items-center ">
            <TaskPriority class="primary" width="14" />
            <div> Task priority</div>
          </div>
        </div>

        <div class="interval text-primary text-base font-semibold">
          <!-- {{ useDateFormatter().convertSecondsToMinutes(transcription.start) }} -->
          {{ `0:${transcription.start}` }}
        </div>
      </div>

      <div class="!w-full">
        <div class="flex items-start space-x-2">
          <div v-if="user">
            <UserAvatar :user="user" class="ml-2" />
          </div>
          <div class="bg-gray-100 rounded p-2 text-base text-gray-800 break-words !w-full">
            {{ transcription.text }}
          </div>
        </div>
        <div class="flex text-sm  text-gray-400 justify-end">
          {{ useDateFormatter().convertTimestampToReadableDate(transcription.timestamp) }}
        </div>
      </div>
    </div>
    <div v-else class="flex items-start">
      <div class="p-1 px-2 text-primary bg-blue-100 text-sm font-semibold rounded w-[200px]">
        <div class="flex space-x-2 items-center ">
          <TaskPriority class="primary" width="14" />
          <div> Task priority</div>
        </div>
      </div>

      <div class="!w-full">
        <div class="flex items-start space-x-2">
          <div v-if="user">
            <UserAvatar :user="user" class="ml-2" />
          </div>
          <div class="bg-gray-100 rounded p-2 text-base text-gray-800 break-words !w-full">
            {{ transcription.text }}
          </div>
        </div>
        <div class="flex text-sm  text-gray-400 justify-end">
          {{ useDateFormatter().convertTimestampToReadableDate(transcription.timestamp) }}
        </div>
      </div>
    </div>
  </div>


</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { authStore } from '@/stores/auth';
import { userStore } from '@/stores/user';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import HistoryInActive from '@/components/atomic-design/atoms/icons/oneOnOne/history-inactive.vue'
import FrameworkInActive from '@/components/atomic-design/atoms/icons/oneOnOne/framework-inactive.vue'
import CoachingInactive from '@/components/atomic-design/atoms/icons/oneOnOne/coaching-inactive.vue'
import RetroStatisticInActive from '@/components/atomic-design/atoms/icons/retrospective/statistic-inactive.vue'


const props = defineProps({
  transcription: {
    type: Object,
    required: true
  },
})

// computed
const isSelf = computed(() => props.transcription.user_id == authStore().user?.user_id)
const user = computed(() => userStore().entries.find(i => i.user_id == props.transcription.user_id))

</script>