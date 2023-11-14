<template>
  <div>
    <VueDraggableNext class="w-full space-y-2" :list="participants" @change="$emit('sorted', participants)"
      v-bind="dragOptions">
      <transition-group type="transition" name="flip-list">
        <div class="flex justify-between p-2 border border-gray-200 rounded-md" v-for="participant in participants"
          :key="participant.user_id" @mouseover="hoveredDiv = participant.user_id" @mouseleave="hoveredDiv = null">
          <div class="flex items-start gap-x-2">
            <UserAvatar id="huddle-members" class="text-base font-semibold !text-gray-500" :size="42"
              :user="participant" />
            <div>
              <p class="text-gray-900 font-semibold leading-normal">
                {{ participant.profile.full_name }}
                <span class="text-gray-500 text-sm" v-if="participant.user_id === authStore().user.user_id">
                  (You)
                </span>
              </p>
              <p class="text-sm text-gray-500">
                {{ participant.profile.role ?? 'Unassigned' }}
              </p>
            </div>
          </div>
          <div class="flex flex-col justify-between">
            <div class="self-end">
              <Dropdown text="left" placement="left" class="">
                <template #trigger>
                  <span class="cursor-pointer px-1">
                    <Fa :icon="['fas', 'ellipsis']" class="text-gray-600"
                      @click="$emit('removeParticipant', participant.user_id)" />
                  </span>
                </template>
                <ListGroup class="w-60 absolute -left-52 top-[20px] flex flex-col">
                  <ListGroupItem @click="" class="!text-gray-700 text-base flex items-center">
                    <template #prefix>
                      <Fa :icon="['fal', 'clock']" class="mr-2" />
                    </template>
                    Edit Allocated Time
                  </ListGroupItem>
                  <ListGroupItem @click="" class="!text-gray-700 text-base flex items-center">
                    <template #prefix>
                      <Fa :icon="['fal', 'pen']" class="mr-2" />
                    </template>
                    Change Task Priority Format
                  </ListGroupItem>
                  <ListGroupItem @click="" class="!text-gray-700 text-base flex items-center"
                    v-if="participant.role === 'observer'">
                    <template #prefix>
                      <Fa :icon="['fal', 'user-gear']" class="text-green-500 mr-2" />
                    </template>
                    Grant Edit Permission
                  </ListGroupItem>
                  <ListGroupItem @click="" class="!text-gray-700 text-base flex items-center"
                    v-if="participant.role === 'member'">
                    <template #prefix>
                      <Fa :icon="['fal', 'flag']" class="text-green-500 mr-2" />
                    </template>
                    Make Leader
                  </ListGroupItem>
                  <ListGroupItem @click="" class="!text-gray-700 text-base flex items-center"
                    v-if="participant.role === 'member'">
                    <template #prefix>
                      <Fa :icon="['fal', 'flag']" class="mr-2" />
                    </template>
                    Make Secondary Leader
                  </ListGroupItem>
                  <ListGroupItem @click="" class="!text-gray-700 text-base flex items-center"
                    v-if="participant.role === 'member' || participant.role === 'observer'">
                    <template #prefix>
                      <Fa :icon="['fas', 'paper-plane']" class="mr-2" />
                    </template>
                    Resend Invitation
                  </ListGroupItem>
                  <ListGroupItem @click="" class="!text-red-500 text-base flex items-center"
                    v-if="participant.role === 'leader'">
                    <template #prefix>
                      <Fa :icon="['fas', 'user-slash']" class="mr-2" />
                    </template>
                    Remove Leader Role
                  </ListGroupItem>
                  <ListGroupItem @click="$emit('removeParticipant')" class="!text-red-500 text-base flex items-center">
                    <template #prefix>
                      <Fa :icon="['fal', 'trash-alt']" class="mr-2" />
                    </template>
                    Remove
                  </ListGroupItem>
                </ListGroup>
              </Dropdown>
            </div>
            <div class="flex items-center gap-x-2" v-if="participant.duration">
              <Fa :icon="['fal', 'clock']" class="text-gray-500" />
              <p class="text-gray-500 text-sm">{{ participant.duration }} mins</p>
            </div>
          </div>
        </div>
      </transition-group>
    </VueDraggableNext>
  </div>
</template>

<script setup>
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { authStore } from '@/stores/auth'
import { computed } from 'vue'

defineProps({
  participants: {
    type: Array,
    required: true
  }
})

const dragOptions = computed(() => {
  return {
    animation: 0,
    group: 'huddle_participants',
    disabled: false,
    ghostClass: 'ghost'
  }
})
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
}</style>
