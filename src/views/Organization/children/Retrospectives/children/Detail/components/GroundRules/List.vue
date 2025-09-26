<template>
  <Modal @hidden="handleHidden" ref="modal">
    <div class="w-[800px] bg-white rounded dark:bg-black-700">
      <!-- Header -->
      <div class="flex items-center px-4 py-1.5 border-b dark:border-b-gray-600">
        <div>
          <h3 class="text-2xl font-semibold dark:text-white">Ground Rules</h3>
        </div>
        <div class="ml-auto flex">
          <div class="relative flex">
            <span v-if="broadcaster"
              class="animate-ping left-[8px] top-[8px] absolute inline-flex h-[15px] w-[15px] rounded-full bg-warning opacity-75"></span>
            <button v-if="session?.status === SessionStatus.InProgress" class="p-2 relative dark:text-black-400 dark:hover:text-white" @click="broadcast"
              v-tippy="broadcaster ? (broadcaster.user_id == authStore().user_id ? 'You are broadcasting' : broadcaster.profile?.first_name + ' is broadcasting') : 'Broadcast Ground Rules'">
              <Fa :icon="['fal', 'tower-broadcast']" />
            </button>
          </div>
          <button class="p-2 dark:text-black-400 dark:hover:text-white" @click="hide">
            <Fa :icon="['fal', 'times']" class="w-5 h-5" />
          </button>
        </div>
      </div>

      <div>
        <ul class="px-5 py-2 list-disc list-inside">
          <li v-for="(rule, index) in groundRules" :key="index"
            class="text-gray-700 dark:text-gray-300 font-medium text-[13px]">
            {{ rule }}
          </li>
        </ul>
      </div>

      <div v-if="false" class="flex mt-5 p-3 border-t dark:border-t-gray-600">
        <div class="ml-auto">
          <button class="mr-5 dark:text-black-400" @click="hide">Cancel</button>
          <button class="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium"
            @click="hide">
            Got it
          </button>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import { sessionStore } from '@/stores/session/session'
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import { videoRoomStore } from '@/stores/video_room/video_room'

// Ground rules data
const groundRules = ref([
  "Don't make it personal, don't take it personally.",
  "Listen actively and respectfully to others, even if you disagree with their perspective.",
  "Everyone's experience is valid.",
  "Focus on improvement, rather than placing blame.",
  "Follow the boundaries of the discussion (focus on the current sprint).",
  "Give and receive feedback constructively, focusing on improvement rather than personal criticism (Constructive Feedback).",
  "One conversation at a time.",
  "Keep other distractions away and stay attentive to the present moment."
])

// Modal ref
const modal = ref<typeof Modal>()

// Computed properties
const broadcaster = computed(() => userStore().entries.find(i => i.user_id === sessionStore().meta?.broadcaster_user_id))
const session = computed(() => sessionStore().currentSession)

// Methods
const show = () => {
  modal.value?.show()
}

const hide = () => {
  modal.value?.hide()
}

const broadcast = () => {
  if (broadcaster.value) {
    sessionStore().setMeta({
      broadcaster_user_id: null
    })
  } else {
    sessionStore().setMeta({
      broadcaster_user_id: authStore().user_id
    })
  }
}

const handleHidden = () => {
  if (broadcaster.value?.user_id === authStore().user_id) {
    sessionStore().setMeta({
      broadcaster_user_id: null
    })
  }
}

watch(() => broadcaster.value, () => {
  if (broadcaster.value && videoRoomStore().webrtc?.status === 'connected') {
    show()
  } else {
    hide()
  }
})

watch(() => videoRoomStore().webrtc?.status, () => {
  if (videoRoomStore().webrtc?.status === 'connected' && broadcaster.value) {
    show()
  }
})

// Expose methods for parent component
defineExpose({
  show,
  hide
})
</script>
