<template>
  <div v-if="computedRole">
    <ul @click="showMembersModal" class="member-list flex items-center">
      <li v-for="member in computedRole.limited_users" :key="member.user_id">
        <member class="item" :member="member" />
      </li>
      <li v-if="computedRole.users_count > 5">
        <div class="pl-3 text-xs text-muted"> + {{ computedRole.users_count - 5 }} more </div>
      </li>
      <li class="pl-3">
        <button class="p-2" @click.stop="addMember">
          <Fa :icon="['fas', 'user-plus']" />
        </button>
      </li>
    </ul>
    <MembersModal ref="membersModal" @add="addMember" :role="role" />
    <AddMemberModal :role="computedRole"
      ref="addMemberModal" />
  </div>
</template>
<script setup lang="ts">
// relative components
import { computed, ref, type PropType } from 'vue';

// types
import type { Role } from '@/types/User/Role/Role';

// stores
import { roleStore } from '@/stores/role/role';

// relative components
import Member from './components/Member.vue'
import MembersModal from './components/MembersModal/index.vue'
import AddMemberModal from './components/AddMemberModal/index.vue'

const props = defineProps({
  role: {
    type: Object as PropType<Role>,
    required: true
  }
})

// state
const membersModal = ref<InstanceType<typeof MembersModal>>()
const addMemberModal = ref<InstanceType<typeof AddMemberModal>>()

// computed
const computedRole = computed(() => roleStore().entries.find(role => role.role_id === props.role.role_id))

// methods
function addMember() {
  addMemberModal.value?.show()
}
function showMembersModal() {
  membersModal.value?.show()
}

</script>

<style lang="scss" scoped>
.member-list {
  padding: 0px;
  list-style: none;
  margin: 0px;

  .item {
    display: inline-block;
    margin: 0 -10px;
    vertical-align: middle;

    &:first-child {
      margin-left: 0;
    }
  }
}
</style>