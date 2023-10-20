<template>
  <div>
    <StartBtn v-if="status == null" :sessionableId="oneOnOne.one_on_one_id" sessionableType="one_on_one"/>
    <div v-else-if="useSessionComposable.currentSession.value">
      <InProgressBtn v-if="status === 'in-progress'" :session="useSessionComposable.currentSession.value"/>  
      <StoppedBtn v-if="status === 'stopped'" :session="useSessionComposable.currentSession.value"/>
      <CompletedBtn v-else-if="status === 'completed'" :sessionableId="oneOnOne.one_on_one_id" sessionableType="one_on_one" />
    </div>

    <VideoRoom ref="videoRoom" :disableFloatingVideoFeedForUserIds="disableFloatingVideoFeedForUserIds" v-if="useSessionComposable.currentSession.value" :session="useSessionComposable.currentSession.value"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';

// composables
import useSession from '@/composables/utils/Session/useSession'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// relative components
import StartBtn from './components/StartBtn.vue';
import InProgressBtn from './components/InProgressBtn.vue';
import VideoRoom from './components/VideoRoom.vue'
import StoppedBtn from './components/StoppedBtn.vue';
import CompletedBtn from './components/CompletedBtn.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

const useSessionComposable = useSession(props.oneOnOne.one_on_one_id, 'one_on_one')
// state
const videoRoom = ref<typeof VideoRoom>()

// computed
const status = computed(() => useSessionComposable.currentSession.value?.status)
const disableFloatingVideoFeedForUserIds = computed(() => oneOnOneUserStore().entries.filter((i: any) => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role != OneOnOneUserRole.Observer).map((i: any) => i.user_id))
</script>