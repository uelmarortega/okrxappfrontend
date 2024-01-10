<template>
    <div>
        <transition-group type="transition" name="flip-list">
          <div class="flex justify-between p-2 border mt-2 border-gray-200 rounded-md" v-for="participant in participants"
            :key="participant.user_id">
            <div class="flex items-start gap-x-2">
              <UserAvatar id="huddle-members" class="text-base font-semibold !text-gray-500" :size="42"
                :user="participant" />
              <div>
                <p class="text-gray-900 font-semibold leading-normal">
                  {{ participant.profile?.full_name }}
                  <span class="text-gray-500 text-sm" v-if="participant.user_id === authStore().user?.user_id">
                    (You)
                  </span>
                </p>
                <p class="text-sm text-gray-500">
                  {{ participant.profile?.role ?? 'Unassigned' }}
                </p>
              </div>
            </div>
          </div>
        </transition-group>
    </div>
</template>
  
<script setup lang="ts">
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

//vue
import { type PropType } from 'vue'
  
//store
import { authStore } from '@/stores/auth'
  
//types
import type { User } from '@/types/User/User'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
type Participant = HuddleUser & User
  
defineProps({
    participants: {
      type: Array as PropType<Participant[]>,
      required: true
    }
  })
</script>