<template>
  <div
    v-if="user"
    class="assignee relative hover:z-10 hover:rounded-full hover:ring-2 hover:ring-green-300"
    v-tippy="{
      content: `<div>${user.profile?.full_name}</div> <div class='text-sm'>${user.profile?.role}</div>`,
      placement: 'bottom'
    }"
  >
    <UserAvatar :user="user" />

    <button
      @click="remove"
      class="remove-btn absolute right-[-5px] top-[-5px] bg-danger text-white block rounded-full h-[15px] w-[15px] text-[10px]"
    >
      <Fa :icon="['fal', 'close']" />
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

// types
import type { TsdFeedbackFormUser } from '@/types/TsdFeedback/TsdFeedbackFormUser'

// stores
import { userStore } from '@/stores/user'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user'

const props = defineProps({
  tsdFeedbackFormUser: {
    type: Object as PropType<TsdFeedbackFormUser>,
    required: true
  }
})

// computed
const user = computed(() =>
  userStore().entries.find((i) => i.user_id === props.tsdFeedbackFormUser.user_id)
)

// methods
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return tsdFeedbackFormUserStore().delete(props.tsdFeedbackFormUser.tsd_feedback_form_user_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      //
    }
  })
}
</script>
<style scoped lang="scss">
.assignee {
  .remove-btn {
    display: none;
  }

  &:hover {
    .remove-btn {
      display: block;
    }
  }
}
</style>
