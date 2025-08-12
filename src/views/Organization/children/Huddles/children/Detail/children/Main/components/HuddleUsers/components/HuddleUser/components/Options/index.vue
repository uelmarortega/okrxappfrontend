<template>
  <Popper ref="popper" trigger="click-to-toggle">
    <template #trigger>
      <button class="px-2 hover:bg-light text-sm hover:text-gray-900 text-gray-600 rounded dark:text-black-400 dark:hover:text-white dark:hover:bg-black-700">
        <Fa :icon="['fas', 'ellipsis-v']" />
      </button>
    </template>

    <div class="w-[250px] border rounded py-2 dark:border-gray-600 dark:text-white">
      <list-group-item @click="changeRole(HuddleUserRole.Leader)" v-if="huddleUser.role === HuddleUserRole.Member && hasPermission">
        <template #prefix>
          <Fa :icon="['fal', 'flag']" class="text-success"></Fa>
        </template>
        Make Leader
      </list-group-item>
      <list-group-item @click="changeRole(HuddleUserRole.SecondaryLeader)"
        v-if="huddleUser.role === HuddleUserRole.Member && hasPermission">
        <template #prefix>
          <Fa :icon="['fal', 'flag']"></Fa>
        </template>
        Make Secondary Leader
      </list-group-item>
      <list-group-item @click="changeRole(HuddleUserRole.Member)" v-if="huddleUser.role !== HuddleUserRole.Member && hasPermission">
        <template #prefix>
          <Fa :icon="['fal', 'user-slash']"></Fa>
        </template>
        Remove Leader Role
      </list-group-item>
      <list-group-item @click="openSyncTaskToHuddlesModal(huddleUser)" v-if="authStore().user?.user_id === huddleUser.user_id">
        <template #prefix>
          <Fa :icon="['fal', 'pen']"></Fa>
        </template>
        Change Task Priority Format
      </list-group-item>
      <list-group-item @click="openSetLeaveModal(huddleUser.user_id, user?.profile?.full_name)" v-if="!latest_user_leave">
        <template #prefix>
          <Fa :icon="['fal', 'calendar-circle-user']"></Fa>
        </template>
        Set Leave
      </list-group-item>
      <list-group-item @click="openManageLeaveModal(user?.profile?.full_name, latest_user_leave)" v-if="latest_user_leave">
        <template #prefix>
          <Fa :icon="['fal', 'calendar-pen']"></Fa>
        </template>
        Manage Leave
      </list-group-item>
      <MuteUnMute :huddleUser="huddleUser" @click="popper?.close()" />
      <list-group-item @click="remove" class="!text-danger" v-if="hasPermission">
        <template #prefix>
          <Fa :icon="['fal', 'trash-alt']"></Fa>
        </template>
        Remove
      </list-group-item>
    </div>
  </Popper>
  <SetLeaveModal ref="setLeaveModal" />
  <ManageLeaveModal ref="manageLeaveModal" />
  <SyncTaskToHuddlesModal ref="syncTaskToHuddleModal" />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'
import { ListGroupItem } from 'flowbite-vue'
import { endOfDay, isWithinInterval, startOfDay } from 'date-fns'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import type { UserLeave } from '@/types/User/UserLeave'

// stores
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { userStore } from '@/stores/user';
import { userLeaveStore } from '@/stores/user_leave'
import { authStore } from '@/stores/auth'

// enums
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue'
import SetLeaveModal from './components/SetLeaveModal.vue'
import ManageLeaveModal from './components/ManageLeaveModal.vue'
import SyncTaskToHuddlesModal from './components/SyncTaskToHuddlesModal.vue'
import MuteUnMute from './components/MuteUnMute.vue'

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  hasPermission: {
    type: Boolean,
    required: true
  }
})

const popper = ref<typeof Popper | null>(null)
const setLeaveModal = ref<typeof SetLeaveModal | null>(null)
const manageLeaveModal = ref<typeof ManageLeaveModal | null>(null)
const syncTaskToHuddleModal = ref<typeof SyncTaskToHuddlesModal | null>(null)

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.huddleUser.user_id))
const latest_user_leave = computed(() => {
  const leave_entry = userLeaveStore().entries.find((i: any) => i.user_id == props.huddleUser.user_id)
  if (leave_entry) {
    const start = startOfDay(new Date(leave_entry.start_date))
    const end = endOfDay(new Date(leave_entry.end_date))
    if (isWithinInterval(new Date(), { start: start, end: end })) {
      return leave_entry
    }
  }

  return null
})

// methods
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: `Remove ${user.value?.profile?.first_name} from this huddle?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return huddleUserStore().delete(props.huddleUser.huddle_user_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'Member removed from huddle.', 'success')
    }
  })
}
function changeRole(role: HuddleUserRole) {
  const form = new Form({
    role
  })
  huddleUserStore().patch(props.huddleUser.huddle_user_id, form, null, true)
}

function openSetLeaveModal(user_id: number, name: string | undefined) {
  if (user_id && name) {
    setLeaveModal.value?.setUser(user_id, name)
    setLeaveModal.value?.show()
    popper.value?.close()
  }
}

function openManageLeaveModal(name: string | undefined, leave_entry: UserLeave) {
  if (leave_entry && name) {
    manageLeaveModal.value?.setLeaveEntry(name, leave_entry)
    manageLeaveModal.value?.show()
    popper.value?.close()
  }
}

function openSyncTaskToHuddlesModal(huddle_user: HuddleUser) {
  if (huddle_user) {
    syncTaskToHuddleModal.value?.setHuddleUser(huddle_user)
    syncTaskToHuddleModal.value?.show()
    popper.value?.close()
  }
}
</script>