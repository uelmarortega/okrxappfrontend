<template>
  <div class="observer-item flex p-3 bg-white border rounded relative">
    <UserAvatar :user="user"/>
    <div class="ml-3">
      <div>
        {{ user.profile?.full_name }}
      </div>
      <div class="text-sm text-gray-800">
        {{ user.profile?.role }}
      </div>
    </div>
    <div class="remove-btn">
      <button @click="remove" class="h-[20px] w-[20px] rounded-full bg-danger text-white">
        <Fa :icon="['fal', 'close']" />
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { User } from '@/types/User/User';

// stores
import { userStore } from '@/stores/user';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';

const props = defineProps({
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
    required: true
  }
})

// computed
const user = computed<User>(() => userStore().entries.find((i: User) => i.user_id == props.oneOnOneUser.user_id))

// functions
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: "Your are about to remove an observer.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return oneOnOneUserStore().delete(props.oneOnOneUser.one_on_one_user_id)
    },
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire(
        'Removed!',
        'Observer Removed.',
        'success'
      )
    }
  })
}
</script>
<style scoped lang="scss">
.observer-item {
  .remove-btn {
    display: none;
    position: absolute;
    top: 0px;
    right: 0px;
    transform: translateX(50%) translateY(-50%);
  }

  &:hover {
    .remove-btn {
      display: block;
    }
  }
}
</style>