<template>
  <a :href="href" target="_blank" class="flex flex-row no-underline">
    <div class="w-[60px] flex items-start pt-1">
      <div
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm ring-1 ring-inset"
        :class="iconBgClass"
      >
        <Fa :icon="['fad', typeBadgeIcon]" class="text-lg" :class="iconTextClass" />
      </div>
    </div>
    <div class="w-[310px]">
      <div class="flex items-center gap-1 mb-[2px]">
        <span
          class="text-[0.65rem] font-semibold uppercase px-[5px] py-[1px] rounded"
          :class="typeBadgeClass"
        >
          {{ typeLabel }}
        </span>
        <span
          v-if="notification.data.priority"
          class="text-[0.65rem] font-semibold uppercase px-[5px] py-[1px] rounded"
          :class="priorityBadgeClass"
        >
          {{ notification.data.priority }}
        </span>
      </div>
      <span class="text-[0.78rem] text-[#535A78] dark:text-white block leading-snug">
        <b>New {{ typeLabel }}:</b> {{ notification.data.title }}
      </span>
      <div class="text-xs text-gray-500 dark:text-black-400 mt-[2px]">{{ currentDate }}</div>
    </div>
  </a>
</template>
<script setup lang="ts">
// npm
import { computed, type PropType } from 'vue'
// types
import type { Notification } from '@/types/Notification/Notification'

const props = defineProps({
  notification: {
    type: Object as PropType<Notification>,
    required: true
  },
  currentDate: {
    type: String,
    required: true
  }
})

const adminUrl = import.meta.env.VITE_ADMIN_URL

const href = computed(
  () => `${adminUrl}/feedback?feedback_id=${props.notification.data.feedback_id}`
)

const typeLabel = computed(() => {
  if (props.notification.data.type === 'bug') return 'Bug Report'
  if (props.notification.data.type === 'feature_request') return 'Feature Request'
  return 'Feedback'
})

const typeBadgeIcon = computed(() => {
  return props.notification.data.type === 'bug' ? 'bug' : 'lightbulb-on'
})

const iconBgClass = computed(() => {
  return props.notification.data.type === 'bug' 
    ? 'bg-red-50 ring-red-500/20' 
    : 'bg-emerald-50 ring-emerald-500/20'
})

const iconTextClass = computed(() => {
  return props.notification.data.type === 'bug' 
    ? 'text-red-500' 
    : 'text-emerald-500'
})

const typeBadgeClass = computed(() => {
  return props.notification.data.type === 'bug'
    ? 'bg-red-100 text-red-700'
    : 'bg-emerald-100 text-emerald-700'
})

const priorityBadgeClass = computed(() => {
  const map: Record<string, string> = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-orange-100 text-orange-700',
    critical: 'bg-red-100 text-red-700'
  }
  return map[props.notification.data.priority] ?? 'bg-gray-100 text-gray-600'
})
</script>
