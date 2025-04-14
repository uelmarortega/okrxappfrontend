<template>
  <div class="p-1 border rounded inline-block mr-2 mb-2 dark:border-gray-600">
    <div class="flex items-center py-1">
      <div class="mr-2">
        <UserAvatar class="rounded-full" :size="32" :user="observer.user" />
      </div>
      <div class="grow mb-1">
        <div class="text-sm dark:text-white">
          {{ observer.user.profile.full_name }}
        </div>
        <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-lef dark:text-black-400">
          {{ observer.user.profile.role || 'Unassigned' }}
        </div>
      </div>

      <div>
        <button @click.prevent="remove"
          class="hover:text-red-500 border rounded-full w-[1.8rem] h-[1.8rem] ml-4 dark:text-black-400 dark:border-gray-600">
          <Fa :icon="['fal', 'times']" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const emits = defineEmits(['removeObserver'])

const props = defineProps({
  observer: {
    type: Object,
    required: true
  },
  observers: {
    type: Object,
    required: true
  }
})

function remove() {
  emits('removeObserver', props.observer.user.user_id)
}
</script>
