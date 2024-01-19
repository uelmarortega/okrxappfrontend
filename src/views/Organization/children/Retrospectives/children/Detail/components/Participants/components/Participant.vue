<template>
  <div class="flex cursor-pointer relative" @click="userSelector.selectUser()">
    <div class="mx-auto relative">
      <div class="rounded-full transition-all" :class="userSelector.isSelectedInControlView.value
          ? 'ring-warning ring-4 shadow-md'
          : userSelector.isSelected.value
            ? 'ring-primary ring-4 shadow-md'
            : ''
        ">
        <SoundMeter v-if="videoRoomUserComposable.soundMeter.value && !videoRoomUserComposable.isMuted.value"
          :expandSize="5" :soundMeter="videoRoomUserComposable.soundMeter.value" />
        <UserAvatar v-if="user" :user="user" :size="40" />

        <div v-tippy="'Facilitator'"
          v-if="retrospectiveUser.role === RetrospectiveUserRole.Facilitator"
          class="absolute w-[12px] h-[12px] bg-white rounded-full top-0 right-[-4px]">
          <Fa :icon="['fal', 'flag']"
            class="text-[10px] absolute-center text-success"></Fa>
        </div>
      </div>
    </div>
    <div v-if="userSelector.inControlView.value" class="absolute top-[0px] left-[0px]"
      v-tippy="{ content: 'In Control View' }">
      <ControlIcon class="warning h-[15px]" />
    </div>

    <!-- online indicator -->
    <div v-if="videoRoomUserComposable.webrtc.value">
      <div :class="videoRoomUserComposable.isConnected.value ? 'bg-success' : 'bg-danger'" v-tippy="{
        content: videoRoomUserComposable.isConnected.value
          ? `<span class='text-success'>Online</span>`
          : `<span class='text-danger'>Offline</span>`
      }" class="absolute h-[10px] w-[10px] rounded-full bottom-0 right-0"></div>

      <div v-if="videoRoomUserComposable.isMuted.value && videoRoomUserComposable.isConnected.value"
        class="absolute bottom-[-4px] left-[5px] text-[12px] text-danger" v-tippy="{ content: 'Muted' }">
        <Fa :icon="['fas', 'volume-xmark']" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

// composables
import useUserSelector from '@/composables/utils/Session/useUserSelector'

// types
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'

// stores
import { userStore } from '@/stores/user'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import SoundMeter from '@/components/atomic-design/organisms/VideoRoom/components/SoundMeter.vue'
import ControlIcon from '@/components/atomic-design/atoms/icons/videoRoom/Control.vue'
import useVideoRoomUser from '@/composables/utils/VideoRoom/useVideoRoomUser'
import RetrospectiveUserRole from '@/enum/modules/retrospective_user/RetrospectiveUserRole'

const props = defineProps({
  retrospectiveUser: {
    type: Object as PropType<RetrospectiveUser>,
    required: true
  }
})

// computed
const user = computed(() =>
  userStore().entries.find((i) => i.user_id == props.retrospectiveUser.user_id)
)
const userSelector = computed(() => useUserSelector(props.retrospectiveUser.user_id))
const videoRoomUserComposable = computed(() => useVideoRoomUser(props.retrospectiveUser.user_id))
</script>
