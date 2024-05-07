<template>
  <div>
    {{ sessionStore().meta }}
    <button class="__start __report-status" @click="submit" v-if="!readonly">
      <Fa class="mr-2" :icon="['fal', 'circle-play']" />
      Start
    </button>
  </div>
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
import { format } from 'date-fns';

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
  sessionName: {
    type: String,
    default: ''
  },
  isOneSessionPerDay: {
    type: Boolean
  },
})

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
  form.value.is_one_session_per_day = props.isOneSessionPerDay
  form.value.session_date = format(new Date(), 'yyyy-MM-dd')
  form.value.meta = {
    current_page: sessionStore().meta?.current_page
  } 

  Swal.fire({
    title: 'Are you sure?',
    text: `Start ${props.sessionName} Session`,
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

<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  text-transform: capitalize;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

  &.__start {
    color: #ffffff;
    border: 1px solid #34d188;
    background-color: #34d188;
  }
}
</style>