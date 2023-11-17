<template>
  <div class="relative">
    <div class="member relative">
      <UserAvatar
        :id="tooltipId"
        class="rounded-full hover:ring-2 hover:ring-green-300 hover:z-[1]"
        :size="32"
        :user="member.user"
        v-tippy="{
          content: `<span class='capitalize text-sm'>${member.user?.profile.full_name} </br>(${member.user?.profile.role}) </span>`,
          placement: 'top'
        }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  member: {
    type: Object,
    required: true
  },
  moduleType: {
    type: String,
    required: true
  }
})

const tooltipId = computed(() => {
  if (props.moduleType == 'retrospective') {
    return props.member?.retrospective_user_id
  } else if (props.moduleType == 'huddle') {
    return props.member?.huddle_user_id
  } else if (props.moduleType == 'user') {
    return props.member?.user.user_id
  }
  return
  // add other module here for unique tooltipID
})
</script>

<style lang="scss" scoped>
.member {
  margin-left: -0.3rem;
}

.leader-badge {
  position: absolute;
  bottom: -5px;
  right: -5px;
}
</style>
