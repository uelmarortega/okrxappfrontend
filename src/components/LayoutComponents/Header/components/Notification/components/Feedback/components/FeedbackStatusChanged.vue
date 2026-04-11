<template>
  <a :href="href" target="_blank" class="flex flex-row no-underline">
    <div class="w-[60px] flex items-start pt-1">
      <div
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm ring-1 ring-inset bg-blue-50 ring-blue-500/20"
      >
        <Fa :icon="['fad', 'arrows-rotate']" class="text-lg text-blue-500" />
      </div>
    </div>
    <div class="w-[310px]">
      <div class="flex items-center gap-1 mb-[2px]">
        <span class="text-[0.65rem] font-semibold uppercase px-[5px] py-[1px] rounded bg-blue-100 text-blue-700">
          Status Changed
        </span>
      </div>
      <span class="text-[0.78rem] text-[#535A78] dark:text-white block leading-snug">
        <b>{{ notification.data.title }}</b>
      </span>
      <div class="flex items-center gap-1 mt-[3px]">
        <span
          class="text-[0.65rem] font-semibold uppercase px-[5px] py-[1px] rounded"
          :class="statusBadgeClass(notification.data.old_status)"
        >
          {{ formatStatus(notification.data.old_status) }}
        </span>
        <Fa :icon="['fal', 'arrow-right']" class="text-gray-400 text-[0.6rem]" />
        <span
          class="text-[0.65rem] font-semibold uppercase px-[5px] py-[1px] rounded"
          :class="statusBadgeClass(notification.data.new_status)"
        >
          {{ formatStatus(notification.data.new_status) }}
        </span>
      </div>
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
    required: true,
  },
  currentDate: {
    type: String,
    required: true,
  },
})

const adminUrl = import.meta.env.VITE_ADMIN_URL

const href = computed(
  () => `${adminUrl}/feedback?feedback_id=${props.notification.data.feedback_id}`
)

const STATUS_BADGE_CLASSES: Record<string, string> = {
  open: 'bg-green-100 text-green-700',
  in_progress: 'bg-blue-100 text-blue-700',
  pending: 'bg-yellow-100 text-yellow-700',
  resolved: 'bg-emerald-100 text-emerald-700',
  closed: 'bg-gray-100 text-gray-600',
  rejected: 'bg-red-100 text-red-700',
  approved: 'bg-teal-100 text-teal-700',
}

function statusBadgeClass(status: string): string {
  return STATUS_BADGE_CLASSES[status?.toLowerCase()] ?? 'bg-gray-100 text-gray-600'
}

function formatStatus(status: string): string {
  if (!status) return ''
  return status.replace(/_/g, ' ')
}
</script>
