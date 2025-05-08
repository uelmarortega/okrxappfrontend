<template>
  <button
    v-if="!readonly"
    @click="submit"
    class="py-1 px-2 text-md focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-success"
  >
    <Fa class="mr-2" :icon="['fal', 'circle-play']" />
    Start
  </button>
  <div v-else class="rounded border px-2 py-1 bg-gray-100 dark:bg-black-800 dark:border-gray-600 dark:text-black-400">
    <Fa :icon="['fal', 'circle-info']" class="text-primary mr-2 dark:text-black-400" v-tippy="'Session will be initiated by your leader'" />
    Pending
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { sessionStore } from '@/stores/session/session'
import { videoRoomStore } from '@/stores/video_room/video_room'
import type { Session } from '@/types/Session/Session';
import { format } from 'date-fns';
import { computed, ref, type PropType } from 'vue'

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  },
  readonly: {
    type: Boolean,
  },
  sessionName: {
    type: String,
    default: ''
  },
  session: {
    type: Object as PropType<Session|null>,
  },
  isOneSessionPerDay: {
    type: Boolean
  },
})

const emits = defineEmits(['started'])

// computed
const videoRoom = computed(() =>
  videoRoomStore().entries.find(
    (i: any) =>
      i.video_roomable_id == props.sessionableId && i.video_roomable_type == props.sessionableType
  )
)

// state
const form = ref<Form>(
  new Form({
    sessionable_id: null,
    sessionable_type: null,
    status: 'in-progress',
    is_one_session_per_day: null,
    session_date: null
  })
)

// methods
function submit() {
  form.value.sessionable_id = props.sessionableId
  form.value.sessionable_type = props.sessionableType
  form.value.status = 'in-progress'
  form.value.meta = sessionStore().meta
  form.value.is_one_session_per_day = props.isOneSessionPerDay
  form.value.session_date = format(new Date(), 'yyyy-MM-dd')

  if (props.session?.meta) {
    form.value.meta = { ...props.session.meta, ...form.value.meta }
  }

  Swal.fire({
    title: 'Are you sure?',
    text: `Start ${props.sessionName} Session`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, Start it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return Promise.all([createVideoRoom(), sessionStore().post(form.value)])
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('started')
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
