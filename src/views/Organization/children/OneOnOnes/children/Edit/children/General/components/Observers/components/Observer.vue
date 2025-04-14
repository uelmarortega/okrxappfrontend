<template>
  <div class="flex items-center justify-between border border-gray-300 px-3 py-2 rounded-md mb-2 dark:border-gray-600">
    <div v-if="user" class="flex items-center gap-x-2">
      <UserAvatar id="retro_user_participant" class="text-base font-semibold !text-gray-500" :size="35"
        :user="user" />
      <div class="flex flex-col">
        <p class="text-gray-600 font-base leading-normal dark:text-white">
          {{ user.profile?.full_name }}
        </p>
        <p class="text-sm text-gray-500 dark:text-black-400">{{ user.profile?.role }}</p>
      </div>
    </div>
    <div class="cursor-pointer">
      <Fa :icon="['fal', 'trash-alt']" class="text-red-500" size="lg" @click="remove" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// store
import { userStore } from '@/stores/user';
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';

// custom types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
    required: true
  },
})

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.oneOnOneUser.user_id))

// functions
function remove() {
  Swal.fire({
    title: `Remove ${user.value?.profile?.first_name} as an observer?`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return oneOnOneUserStore().delete(props.oneOnOneUser.one_on_one_user_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      toast.success('Observer removed', {
        position: 'top-right',
      })
    }
  })
}
</script>