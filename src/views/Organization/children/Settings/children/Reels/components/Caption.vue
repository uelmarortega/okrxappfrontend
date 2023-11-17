<template>
  <div v-if="storedReel">
    {{ storedReel.title }}
    <div v-if="user" class="flex items-center">
      <div class="text-gray-500 mr-2">by</div>
      <UserAvatar :user="user" />
      <div>
        {{ user.profile?.full_name }}
      </div>
    </div>
    {{ storedReel.caption }}
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { Reel } from '@/types/Reel/Reel';
import { userStore } from '@/stores/user';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import { reelStore } from '@/stores/reel/reel';

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  }
})

// computed
const user = computed(() => userStore().entries.find(i => i.user_id == props.reel.created_by))
const storedReel = computed(() => reelStore().entries.find(i => i.reel_id === props.reel.reel_id))
</script>