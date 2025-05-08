<template>
  <div>
    <VueDraggableNext class="w-full space-y-2" :list="participants" @change="$emit('sorted', participants)"
      v-bind="dragOptions">
      <transition-group type="transition" name="flip-list">
        <div class="flex justify-between p-2 border border-gray-200 rounded-md dark:border-gray-600" v-for="participant in participants"
          :key="participant.user_id" @mouseover="hoveredDiv = participant.user_id" @mouseleave="hoveredDiv = null">
          <div class="flex items-start gap-x-2 relative">
            <div class="relative">
              <UserAvatar id="huddle-members" class="text-base font-semibold !text-gray-500" :size="42"
                :user="participant" />
              <div v-tippy="participant.role === HuddleUserRole.Leader ? 'Leader' : 'Secondary Leader'"
                v-if="participant.role === HuddleUserRole.Leader || participant.role === HuddleUserRole.SecondaryLeader"
                class="absolute w-[12px] h-[12px] bg-white rounded-full top-0 right-0">
                <Fa :icon="['fal', 'flag']" :class="participant.role === HuddleUserRole.Leader ? 'text-success' : ''"
                  class="text-[10px] absolute-center"></Fa>
              </div>
            </div>
            <div>
              <p class="text-gray-900 font-semibold leading-normal dark:text-white">
                {{ participant.profile?.full_name }}
                <span class="text-gray-500 text-sm dark:text-black-400" v-if="participant.user_id === authStore().user?.user_id">
                  (You)
                </span>
              </p>
              <p class="text-sm text-gray-500 dark:text-black-400">
                {{ participant.profile?.role ?? 'Unassigned' }}
              </p>
            </div>
          </div>
          <div class="flex flex-col justify-between">
            <div class="self-end">
              <Dropdown text="left" placement="left">
                <template #trigger>
                  <span class="cursor-pointer px-1">
                    <Fa :icon="['fas', 'ellipsis']" class="text-gray-600 dark:text-black-400" />
                  </span>
                </template>
                <ListGroup class="w-[17rem] absolute -left-60 top-[20px] flex flex-col dark:!bg-black-600">
                  <ListGroupItem @click="openEditReportMinuteModal(participant)"
                    class="!text-gray-700 text-base flex items-center dark:!text-white" v-if="participant.role !== 'observer'">
                    <template #prefix>
                      <Fa :icon="['fal', 'clock']" class="mr-2" />
                    </template>
                    Edit Allocated Time
                  </ListGroupItem>
                  <ListGroupItem @click="openEditTaskPriorityModal(participant)"
                    class="!text-gray-700 text-base flex items-center dark:!text-white">
                    <template #prefix>
                      <Fa :icon="['fal', 'pen']" class="mr-2" />
                    </template>
                    Change Task Priority Format
                  </ListGroupItem>
                  <ListGroupItem class="!text-gray-700 text-base flex items-center dark:!text-white"
                    v-if="participant.role === 'observer'">
                    <template #prefix>
                      <Fa :icon="['fal', 'user-gear']" class="mr-2" />
                    </template>
                    Grant Edit Permission
                  </ListGroupItem>
                  <ListGroupItem @click="changeRoleTo(participant, 'leader')"
                    class="!text-gray-700 text-base flex items-center dark:!text-white"
                    v-if="participant.role === 'member' || participant.role === 'secondary_leader'">
                    <template #prefix>
                      <Fa :icon="['fal', 'flag']" class="text-green-500 mr-2" />
                    </template>
                    Make Leader
                  </ListGroupItem>
                  <ListGroupItem @click="changeRoleTo(participant, 'secondary_leader')"
                    class="!text-gray-700 text-base flex items-center dark:!text-white" v-if="participant.role === 'member'">
                    <template #prefix>
                      <Fa :icon="['fal', 'flag']" class="mr-2" />
                    </template>
                    Make Secondary Leader
                  </ListGroupItem>
                  <ListGroupItem @click="resendInvitationAlert(participant)"
                  class="!text-gray-700 text-base flex items-center dark:!text-white"
                  v-if="participant.role === 'member' || participant.role === 'observer'">
                  <template #prefix>
                    <Fa :icon="['fas', 'paper-plane']" class="mr-2" />
                  </template>
                  Resend Invitation
                </ListGroupItem>
                <ListGroupItem @click="changeRoleTo(participant, 'member')"
                  class="!text-red-500 text-base flex items-center dark:!text-white" v-if="participant.role === 'secondary_leader'">
                  <template #prefix>
                    <Fa :icon="['fal', 'user-slash']" class="mr-2" />
                  </template>
                  Remove Secondary Leader Role
                </ListGroupItem>
                  <ListGroupItem @click="changeRoleTo(participant, 'member')"
                    class="!text-red-500 text-base flex items-center dark:!text-white" v-if="participant.role === 'leader'">
                    <template #prefix>
                      <Fa :icon="['fas', 'user-slash']" class="mr-2" />
                    </template>
                    Remove Leader Role
                  </ListGroupItem>
                  <ListGroupItem @click="removeParticipantAlert(participant)"
                    class="!text-red-500 text-base flex items-center">
                    <template #prefix>
                      <Fa :icon="['fal', 'trash-alt']" class="mr-2" />
                    </template>
                    Remove
                  </ListGroupItem>
                </ListGroup>
              </Dropdown>
            </div>
            <div class="flex items-center gap-x-2" v-if="participant.report_minutes">
              <Fa :icon="['fal', 'clock']" class="text-gray-500" />
              <p class="text-gray-500 text-sm">{{ participant.report_minutes }} mins</p>
            </div>
          </div>
        </div>
      </transition-group>
    </VueDraggableNext>
    <EditReportMinuteModal ref="reportMinuteModal" :participants="participants" />
    <EditTaskPriorityModal ref="taskPriorityModal" :participants="participants" />
  </div>
</template>

<script setup lang="ts">
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import EditReportMinuteModal from './EditReportMinuteModal.vue'
import EditTaskPriorityModal from './EditTaskPriorityModal.vue'
import Swal from 'sweetalert2'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { VueDraggableNext } from 'vue-draggable-next'

//vue
import { computed, ref, type PropType } from 'vue'

//store
import { authStore } from '@/stores/auth'

//enum
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'

//types
import type { User } from '@/types/User/User'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
type Participant = HuddleUser & User

const props = defineProps({
  participants: {
    type: Array as PropType<Participant[]>,
    required: true
  }
})

const emit = defineEmits(['removeParticipant', 'sorted', 'changeRole', 'resendInvitation'])

const reportMinuteModal = ref<typeof EditReportMinuteModal | null>(null)
const taskPriorityModal = ref<typeof EditTaskPriorityModal | null>(null)
const hoveredDiv = ref<number | null>(null)
const dragOptions = computed(() => {
  return {
    animation: 0,
    group: 'huddle_participants',
    disabled: false,
    ghostClass: 'ghost'
  }
})

function removeParticipantAlert(participant: User) {
  Swal.fire({
    title: 'Are you sure?',
    text: `You are about to remove ${participant.profile?.full_name} from this huddle group.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      emit('removeParticipant', participant)
      Swal.close()
    }
  })
}

function resendInvitationAlert(participant: User) {
  Swal.fire({
    title: 'Are you sure?',
    text: `You are about to resend huddle invitation for ${participant.profile?.full_name}.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      emit('resendInvitation', participant)
      Swal.close()
    }
  })
}

function changeRoleTo(participant: Participant, role: string) {
  const action = changeRoleAction(participant, role)

  Swal.fire({
    title: 'Are you sure?',
    text: action.message,
    icon: 'warning',
    showCancelButton: true,
    showConfirmButton: action.showConfirmButton,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      emit('changeRole', { participant: participant, role: role })
      Swal.close()
    }
  })
}

function openEditReportMinuteModal(participant: Participant) {
  if (reportMinuteModal.value) {
    reportMinuteModal.value.selectParticipant(participant)
    reportMinuteModal.value.show()
  }
}

function openEditTaskPriorityModal(participant: Participant) {
  if (taskPriorityModal.value) {
    taskPriorityModal.value.selectParticipant(participant)
    taskPriorityModal.value.show()
  }
}

function changeRoleAction(participant: Participant, role: string) {
  let message = ''
  let showConfirmButton = true
  if (role === 'member') {
    //check the number of leader in the huddle, if only 1 leader prevent change role
    const leaderCount = props.participants.filter(participant => participant.role === 'leader').length

    if (participant.role === HuddleUserRole.Leader && leaderCount === 1) {
      message = 'A huddle should at least have one Huddle Leader. Please assign a new Huddle Leader first and then try again.'
      showConfirmButton = false
    } else {
      let participant_role = participant.role === HuddleUserRole.Leader ? 'LEADER' : 'SECONDARY LEADER'
      message = `You are about to remove ${participant.profile?.full_name}'s ${participant_role} role`
    }
  } else {
    message = `You are about to change ${participant.profile?.full_name}'s role to ${role.replace('-', ' ').toUpperCase()}.`
  }

  return { message, showConfirmButton }
}
</script>

<style scoped>
.flip-list-move {
  transition: transform 0.5s;
}

.no-move {
  transition: transform 0s;
}

.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}
</style>
