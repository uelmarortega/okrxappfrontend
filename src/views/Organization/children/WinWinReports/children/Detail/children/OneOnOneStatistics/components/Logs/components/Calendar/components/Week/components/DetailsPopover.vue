<template>
  <Popper ref="popper" trigger="hover" placement="top" class="bg-gray-900 ">
    <template #trigger>
      <slot />
    </template>

    <template #default="{ close }">
      <div class="w-[150px] px-2 py-2 bg-gray-900 rounded">
        <div class="text-left">
          <UserAvatar class="inline-block mr-1" v-for="participant in participants" :key="participant.user_id"
            :user="participant" :size="32" />
        </div>
        <div v-if="day?.one_on_one_session?.status == 'in-progress'">
          <span class="text-warning">IN-PROGRESS</span>
        </div>
        <div v-else-if="day?.one_on_one_session?.status == 'completed'" class="text-white">
          <span class="text-white">Duration:</span> {{ duration }}
        </div>
        <div v-else-if="day?.one_on_one_session?.status == 'paused'" class="text-danger">PAUSED</div>
        <div v-else-if="day?.one_on_one_session?.status == 'missed'" class="text-danger">MISSED</div>
      </div>
    </template>
  </Popper>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  day: {
    type: Object,
    required: true
  },
})

// state
const popper = ref<InstanceType<typeof Popper>>()
const participants = computed(() => props.day.one_on_one_session?.attendances.map(i => i.user))
const duration = ref('--')
</script>