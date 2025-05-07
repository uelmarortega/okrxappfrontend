<template>
  <div>
    <Button :variant="isDark ? 'primary' : 'light'" @click="open">
      <Fa :icon="['fal', 'book']" class="mr-2" />
      Team Purpose
    </Button>

    <Modal @hidden="handleHidden" ref="modal">
      <div class="w-[800px] bg-white rounded dark:bg-black-700">
        <div class="flex px-4 py-2 border-b dark:border-b-gray-600">
          <div>
            <h3 class="text-2xl font-semibold dark:text-white"> Team Purpose </h3>
          </div>
          <div class="ml-auto flex">
            <button></button>
            <button v-if="!broadcaster" class="p-2 dark:text-black-400 dark:hover:text-white" @click="edit" v-tippy="'Edit'">
              <Fa :icon="['fal', 'pen']" />
            </button>
            <div class="relative flex">
              <span v-if="broadcaster"
                class="animate-ping left-[8px] top-[8px] absolute inline-flex h-[15px] w-[15px] rounded-full bg-warning opacity-75"></span>
              <button v-if="session?.status === SessionStatus.InProgress" class="p-2 relative dark:text-black-400 dark:hover:text-white" @click="broadcast"
                v-tippy="broadcaster ? (broadcaster.user_id == authStore().user_id ? 'You are broadcasting' : broadcaster.profile?.first_name + ' is broadcasting') : 'Trigger Team Purpose Display for the other Team Members'">
                <Fa :icon="['fal', 'tower-broadcast']" />
              </button>
            </div>
          </div>
          <button class="p-2 dark:text-black-400 dark:hover:text-white" @click="close">
            <Fa :icon="['fal', 'times']" />
          </button>
        </div>
        <div>
          <div>
            <Viewer v-if="!isEditing" @click="edit" class="hover:bg-gray-100 dark:bg-black-600 dark:text-white" v-model="huddle.team_purpose" />
            <Default ref="editor" v-else v-model="form.team_purpose" class="dark:bg-black-600 dark:text-white"/>
          </div>
          <div v-if="isEditing" class="flex mt-5 p-3 border-t dark:border-t-gray-600">
            <div class="ml-auto">
              <button :disabled="form.busy" class="mr-5 dark:text-black-400" @click="isEditing = false">Cancel</button>
              <Button :disabled="form.busy" @click="submit" variant="primary">
                <Spinner color="purple" class="inline-block mr-2" v-if="form.busy" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch, nextTick, computed } from 'vue';

// types
import type { Huddle } from '@/types/Huddle/Huddle';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Viewer from '@/components/atomic-design/atoms/RichTextEditor/Viewer.vue';
import Default from '@/components/atomic-design/atoms/RichTextEditor/Default.vue';
import { huddleStore } from '@/stores/huddle/huddle';
import { Spinner } from 'flowbite-vue';
import { sessionStore } from '@/stores/session/session';
import { userStore } from '@/stores/user';
import { authStore } from '@/stores/auth';
import SessionStatus from '@/enum/modules/session/SessionStatus';
import { videoRoomStore } from '@/stores/video_room/video_room';
import { useThemeStore } from '@/stores/theme/theme';

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// state
const editor = ref<InstanceType<typeof Default>>()
const modal = ref<InstanceType<typeof Modal>>()
const isEditing = ref(false)
const form = ref<Form>(new Form({
  team_purpose: null
}))

// computed
const broadcaster = computed(() => userStore().entries.find(i => i.user_id === sessionStore().meta?.broadcaster_user_id))
const session = computed(() => sessionStore().currentSession)
const isDark = computed(() => useThemeStore().theme === "dark")

// methods
function edit() {
  if (!broadcaster.value) {
    isEditing.value = true
    nextTick(() => {
      editor.value?.focus()
    })
  }
}
function open() {
  isEditing.value = false
  modal.value?.show()
}
function close() {
  modal.value?.hide()
}
function submit() {
  huddleStore().patch(props.huddle.huddle_id, form.value)
    .then(() => {
      isEditing.value = false
    })
}
function broadcast() {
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
function handleHidden() {
  if (broadcaster.value?.user_id === authStore().user_id) {
    sessionStore().setMeta({
      broadcaster_user_id: null
    })
  }
}

watch(() => props.huddle.team_purpose, () => {
  form.value.team_purpose = props.huddle.team_purpose
}, { immediate: true })
watch(() => broadcaster.value, () => {
  if (broadcaster.value && videoRoomStore().webrtc?.status === 'connected') {
    open()
  } else {
    close()
  }
})
watch(() => videoRoomStore().webrtc?.status, () => {
  if (videoRoomStore().webrtc?.status === 'connected' && broadcaster.value) {
    open()
  }
})
</script>