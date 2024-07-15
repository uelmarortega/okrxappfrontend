<template>
  <div>
    <div class="flex items-center border border-gray-300 rounded p-3">
      <div class="member" v-if="user">
        <UserAvatar :id="user.user_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32" :user="user"
          v-tippy="{
        content: `<span class='capitalize text-sm'>${user.profile?.full_name} </br>(${role}) </span>`,
        placement: 'top'
      }" />
      </div>
      <div class="ml-3" v-if="user">
        <div class="font-medium text-left">
          {{ user.profile?.full_name }}
        </div>
        <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left">
          {{ user.profile?.role || 'Unassigned' }}
        </div>
      </div>


      <div class="ml-auto">
        <!-- <Button class="py-[0.5rem]" :disabled="props.form.busy || !isCurrentUser || !session"
          @click="handleAcknowledgement"
          :class="isAcknowledged && acknowledgedAt ? 'text-white bg-success hover:bg-green-600 focus-ring-4' : 'border !text-gray-700 border-gray-500 bg-light hover:bg-gray-300 hover:bg-gray-300'">
          <Fa class="mr-1" :icon="['fal', 'check']" v-if="isAcknowledged" />
          <Spinner v-else-if="isCurrentUser && props.form.busy" class="mr-1 !inline" /> Acknowledge
        </Button> -->

        <Button type="button">
          <Fa class="mr-1" :icon="['fal', 'check']" />
          Acknowledged
        </Button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch } from 'vue'
import Swal from 'sweetalert2'
import { format, parseISO } from 'date-fns'
import { Button, Spinner } from 'flowbite-vue'

// stores
import { authStore } from '@/stores/auth'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { User } from '@/types/User/User';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'


const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  user: {
    type: Object as PropType<User>,
    required: true
  },
})

const isCurrentUser = computed(() => authStore().user_id == props.user.user_id)


function handleAcknowledgement() {

}

</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }
}
</style>