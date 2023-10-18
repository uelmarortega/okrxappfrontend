<template>
  <div>
    <VueDraggableNext
      class="w-full space-y-2"
      :list="participants"
      @change="$emit('sorted', participants)"
      v-bind="dragOptions"
      @start="isDragging = true"
      @end="isDragging = false"
    >
      <transition-group type="transition" name="flip-list">
        <div
          class="flex justify-between p-2 border border-gray-200 rounded-md"
          v-for="participant in participants"
          :key="participant.user.user_id"
          @mouseover="hoveredDiv = participant.user.user_id"
          @mouseleave="hoveredDiv = null"
        >
          <div class="flex items-start gap-x-2">
            <UserAvatar
              id="huddle-members"
              class="text-base font-semibold !text-gray-500"
              :size="42"
              :user="participant.user"
            />
            <div>
              <p class="text-gray-900 font-semibold leading-normal">
                {{ participant.user.profile.full_name }}
                <span
                  class="text-gray-500 text-sm"
                  v-if="participant.user.user_id === authStore().user.user_id"
                >
                  (You)
                </span>
              </p>
              <p class="text-sm text-gray-500">
                {{ participant.user.profile.role }}
              </p>
            </div>
          </div>
          <div class="flex flex-col justify-between">
            <div class="self-end cursor-pointer">
              <Fa
                :icon="['fal', 'times']"
                class="text-red-500"
                v-show="hoveredDiv === participant.user.user_id"
                @click="$emit('removeParticipant', participant.user.user_id)"
              />
            </div>
            <div class="flex items-center gap-x-2" v-if="hasDuration">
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
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { authStore } from '@/stores/auth'
import { computed, ref } from 'vue'

const props = defineProps({
  participants: {
    type: Array,
    required: true
  },
  hasDuration: {
    type: Boolean,
    default: true
  }
})

const hoveredDiv = ref(null)
const dragOptions = computed(() => {
  return {
    animation: 0,
    group: 'description',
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
}
</style>
