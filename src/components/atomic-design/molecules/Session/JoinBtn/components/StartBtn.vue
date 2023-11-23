<template>
  <button v-if="!readonly" @click="submit"
    class="py-1 px-2 text-md focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-success">
    <Fa class="mr-2" :icon="['fal', 'circle-play']" />
    Start
  </button>
  <router-link v-else :to="link" class="border px-3 py-2 rounded text-primary">
    View
    <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
  </router-link>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// utils
import useModule from '@/composables/utils/useModule';

// enums
import Model from '@/enum/modules/Model';

// stores
import { sessionStore } from '@/stores/session/session'
import { videoRoomStore } from '@/stores/video_room/video_room'
import { useRouter } from 'vue-router';

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String as PropType<Model>,
    required: true
  },
  readonly: {
    type: Boolean
  },
})

// state
const form = ref<Form>(
  new Form({
    sessionable_id: null,
    sessionable_type: null,
    status: 'in-progress'
  })
)
const router = useRouter()
const emits = defineEmits(['started'])

// computed
const videoRoom = computed(() =>
  videoRoomStore().entries.find(
    (i: any) =>
      i.video_roomable_id == props.sessionableId && i.video_roomable_type == props.sessionableType
  )
)

// computed
const link = computed(() => useModule().getModuleLink(props.sessionableId, props.sessionableType))

// methods
function submit() {
  form.value.sessionable_id = props.sessionableId
  form.value.sessionable_type = props.sessionableType
  form.value.status = 'in-progress'
  form.value.meta = sessionStore().meta

  Swal.fire({
    title: 'Are you sure?',
    text: 'Start Huddle Session',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, Start it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return Promise.all([createVideoRoom(), sessionStore().post(form.value)])
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('started')
      goToRoom()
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
function goToRoom() {
  return router.push(link.value)
}
</script>
