<template>
  <Button v-if="!readonly" @click="submit" v-tippy="{ content: 'Start Session' }" variant="transparent" class="dark:!bg-black-600 dark:focus:ring-0 dark:border-gray-600 dark:text-white">
    <Fa :icon="['fal', 'video']" />
  </Button>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue';

// custom types
import type { Session } from '@/types/Session/Session';
import { sessionStore } from '@/stores/session/session';
import { videoRoomStore } from '@/stores/video_room/video_room';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  },
  session: {
    type: Object as PropType<Session | null>,
  },
  readonly: {
    type: Boolean,
  },
})

const emits = defineEmits(['started'])

// state
const form = ref(
  new Form({
    sessionable_id: null,
    sessionable_type: null,
    status: 'in-progress'
  })
)

// computed
const videoRoom = computed(() =>
  videoRoomStore().entries.find(
    (i: any) =>
      i.video_roomable_id == props.sessionableId && i.video_roomable_type == props.sessionableType
  )
)

// functions
function submit() {
  form.value.sessionable_id = props.sessionableId
  form.value.sessionable_type = props.sessionableType
  form.value.status = 'in-progress'
  form.value.meta = sessionStore().meta

  Swal.fire({
    title: 'Are you sure?',
    text: `Start Session`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, Start it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return Promise.all([createVideoRoom(), startSession()])
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('started')
    }
  })
}
function startSession() {
  return new Promise((resolve, reject) => {
    try {
      if (props.session) {
        sessionStore().patch(props.session.session_id, form.value)
          .then(resolve)
      } else {
        sessionStore().post(form.value)
          .then(resolve)
      }
    } catch (err) {
      console.error(err)
      reject(err)
    }
  })
}
async function createVideoRoom() {
  if (!videoRoom.value) {
    // create video room
    var form = new Form({
      name: 'Video Room',
      video_roomable_id: props.sessionableId,
      video_roomable_type: props.sessionableType
    })

    await videoRoomStore().post(form)
  }
}
</script>