<template>
  <div class="positon-relative">
    <div class="member position-relative">
      <UserAvatar
        :id="member.retrospective_id"
        class="rounded-full hover:border-[3px] hover:border-green-300"
        size="32"
        :value="member.user"
      />
      <Tooltip
        ref="tooltip"
        :triggerElId="member.retrospective_id"
        placement="top"
        size="sm"
        class="w-40"
      >
        <span class="capitalize"
          >{{ member.user.profile.full_name }} ({{ member.user.profile.role }})
        </span>
      </Tooltip>
    </div>
  </div>
</template>

<script setup lang="ts">
// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

const props = defineProps({
  member: {
    type: Object,
    required: true
  }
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
