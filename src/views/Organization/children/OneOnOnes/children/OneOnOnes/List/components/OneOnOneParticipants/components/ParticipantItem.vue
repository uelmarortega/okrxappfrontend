<template>
  <div class="flex">
    <div class="member">
      <!-- <UserAvatar
        class="rounded-full border-3 border-white bg-white hover:border-green-500"
        size="32"
        :value="user"
      /> -->
    </div>
    <div>
      <div class="text-gray-800 font-semibold text-md">{{userRole.user.profile.full_name }}</div>
      <div class="text-gray-400 text-sm">
        <span v-if="positionTitle">
          {{ positionTitle }}
        </span>
        <span v-else> Unassigned </span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// store
import { userStore } from '@/stores/user';
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';

// library
// import extractPositionTitle from '@/lib/Position'

const props = defineProps({
  oneOnOneUser: {
    type: Object,
    required: true
  },
  role: {
    type: String,
    required: true
  }
})

//computed
// const user = computed(() => {
//   if (props.oneOnOneUser.role == props.role) {
//     return props.oneOnOneUser.user
//   }
// })


const userRole = computed(() => oneOnOneUserStore().entries.find( (i: any) => i.user_id == props.oneOnOneUser.user_id && i.role == props.role))
const user = computed(() => userStore().entries.find( (i: any) => i.user_id == props.oneOnOneUser.user_id))



const positionTitle = computed(() => {
  // return extractPositionTitle(user)
  return "position"
})

</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }
}
</style>
