<template>
  <div class="flex py-3">
    {{ transcription.timestamp }}
    <div v-if="isSelf" class="ml-auto flex items-end">
      <div class="bg-primary rounded p-3 text-white max-w-[400px]">
        {{ transcription.text }}
      </div>
      <div v-if="user">
        <UserAvatar :user="user" class="ml-2" />
      </div>
    </div>
    <div v-else class="flex items-end">
      <div v-if="user">
        <UserAvatar :user="user" />
      </div>
      <div class="bg-gray-200 rounded p-3 ml-2 max-w-[400px]">
        {{ transcription.text }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { authStore } from '@/stores/auth';
import { userStore } from '@/stores/user';
import { computed } from 'vue';
import UserAvatar from '../../../UserAvatar.vue';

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