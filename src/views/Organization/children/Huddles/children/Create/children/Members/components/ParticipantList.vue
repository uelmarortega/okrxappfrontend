<template>
  <div>
    <VueDraggableNext class="w-full space-y-1" :list="participants" @change="$emit('sorted', participants)"
      v-bind="dragOptions" @start="isDragging = true" @end="isDragging = false">
      <transition-group type="transition" name="flip-list">
        <div class="flex justify-between p-2 border border-gray-200 rounded-md dark:border-gray-600" v-for="participant in participants"
          :key="participant.user_id" @mouseover="hoveredDiv = participant.user_id" @mouseleave="hoveredDiv = 0">
          <div class="flex items-start gap-x-2">
            <UserAvatar id="huddle-members" class="text-base font-semibold !text-gray-500" :size="42"
              :user="participant" />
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
            <div class="self-end cursor-pointer">
              <Fa :icon="['fal', 'times']" class="text-red-500" v-show="hoveredDiv === participant.user_id"
                @click="$emit('removeParticipant', participant.user_id)" />
            </div>
            <div class="flex items-center gap-x-2" v-if="participant.report_minutes">
              <Fa :icon="['fal', 'clock']" class="text-gray-500 dark:text-black-400" />
              <button type="button" @click="openEditReportMinuteModal(participant)">
                <p class="text-gray-500 text-sm dark:text-black-400">{{ participant.report_minutes }} mins</p>
              </button>
            </div>
          </div>
        </div>
      </transition-group>
    </VueDraggableNext>
    <EditReportMinuteModal ref="reportMinuteModal" @update-report-minute="handleUpdateReportMinute" />
  </div>
</template>

<script setup lang="ts">
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import EditReportMinuteModal from './EditReportMinuteModal.vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { authStore } from '@/stores/auth'
import { computed, ref } from 'vue'

// types
import type { User } from '@/types/User/User'; 
interface ReportMinutes {
  report_minutes: number
}
type Participant = User & ReportMinutes

defineProps({
  participants: {
    type: Array<Participant>,
    required: true
  }
})

const emit = defineEmits(['updateReportMinute', 'removeParticipant', 'sorted'])

const reportMinuteModal = ref<typeof EditReportMinuteModal | null>(null)
const editedParticipant = ref()
const isDragging = ref(false)
const hoveredDiv = ref(0)
const dragOptions = computed(() => {
  return {
    animation: 0,
    group: 'huddle_participants',
    disabled: false,
    ghostClass: 'ghost'
  }
})

function openEditReportMinuteModal(participant: Participant) {
  if (reportMinuteModal.value) {
    reportMinuteModal.value.selectParticipant(participant)
    editedParticipant.value = participant.user_id
    reportMinuteModal.value.show()
  }
}

function handleUpdateReportMinute(report_minutes: number) {
  emit('updateReportMinute', {
    user_id: editedParticipant.value,
    report_minutes: report_minutes
  })

  editedParticipant.value = null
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
